// Run against the local Vite server and a headless Chrome debugging port.
// CHROME_DEBUG_URL and CLINIC_BASE_URL may override the local defaults.
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const tabs = await fetch(`${process.env.CHROME_DEBUG_URL ?? 'http://127.0.0.1:9223'}/json/list`).then(r => r.json())
const tab = tabs.find(item => item.type === 'page')
assert.ok(tab, 'Chrome must have an open page')
const socket = new WebSocket(tab.webSocketDebuggerUrl)
await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }))
let nextId = 0
const pending = new Map()
const errors = []
socket.addEventListener('message', event => {
  const message = JSON.parse(event.data)
  if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text)
  const request = pending.get(message.id)
  if (request) { pending.delete(message.id); if (message.error) request.reject(message.error); else request.resolve(message.result) }
})
function send(method, params = {}) {
  return new Promise((resolve, reject) => { const id = ++nextId; pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params })) })
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
  return result.result.value
}
async function until(expression) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await evaluate(expression)) return
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  throw new Error(`Timed out: ${expression}`)
}
const base = process.env.CLINIC_BASE_URL ?? 'http://127.0.0.1:5173'
async function visit(path) {
  await send('Page.navigate', { url: `${base}${path}` })
  await until(`location.pathname === ${JSON.stringify(path)} && document.readyState === 'complete' && !!document.querySelector('.setup-card') && [...document.images].every(i => i.complete)`)
  await evaluate('document.fonts.ready.then(() => true)')
  await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
}
const output = join(tmpdir(), 'mediclinic-component-checks')
await mkdir(output, { recursive: true })
await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1080, deviceScaleFactor: 1, mobile: false })
try {
  const reports = []
  for (const [route, completed] of [['', 0], ['/setup', 4], ['/running', 6]]) {
    if (!route) await visit('/clinic/overview')
    else {
      await evaluate(`document.querySelector('.clinic-overview-navigation a[href="/clinic/overview${route}"]').click()`)
      await until(`location.pathname === '/clinic/overview${route}' && document.querySelector('progress').value === ${completed} && [...document.images].every(i => i.complete)`)
    }
    assert.equal(await evaluate("document.querySelectorAll('.clinic-overview-navigation a[aria-current=page]').length"), 1)
    assert.equal(await evaluate("document.querySelector('progress').value"), completed)
    assert.equal(await evaluate("document.querySelectorAll('.setup-step').length"), 10)
    const images = await evaluate("[...document.images].map(i=>({file:i.src.split('/').pop(),loaded:i.naturalWidth>0,naturalWidth:i.naturalWidth,naturalHeight:i.naturalHeight,width:i.getBoundingClientRect().width,height:i.getBoundingClientRect().height}))")
    assert.ok(images.every(image => image.loaded && image.width > 0 && image.height > 0), 'Every static asset must load in its visible slot')
    assert.ok(images.filter(image => image.file.endsWith('.svg')).every(image => Math.abs(image.width - image.naturalWidth) < 1 && Math.abs(image.height - image.naturalHeight) < 1), 'SVG dimensions must match exported design assets')
    assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'), false)
    const screenshot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false })
    await writeFile(join(output, `${route.slice(1) || 'new'}.png`), Buffer.from(screenshot.data, 'base64'))
    reports.push({ route: route || '/overview', completed, images })
  }
  await evaluate("document.querySelector('.setup-continue').click()")
  await until("!!document.querySelector('.setup-card:not(.setup-card-compact)')")
  assert.equal(await evaluate("document.querySelector('progress').value"), 6, 'Opening checklist preserves completed steps')
  await visit('/clinic/overview')
  await evaluate("window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true, cancelable: true }))")
  assert.equal(await evaluate("document.activeElement === document.querySelector('input[type=search]')"), true, 'Ctrl K focuses search')
  await evaluate("(()=>{const input=document.querySelector('input[type=search]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'Specialties');input.dispatchEvent(new Event('input',{bubbles:true}));})()")
  await until("document.querySelectorAll('.setup-step').length === 1")
  await evaluate("(()=>{const input=document.querySelector('input[type=search]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'');input.dispatchEvent(new Event('input',{bubbles:true}));})()")
  await until("document.querySelectorAll('.setup-step').length === 10")
  assert.equal(await evaluate("document.querySelectorAll('.setup-step button:disabled').length"), 9)
  await evaluate("document.querySelector('.setup-continue').click()")
  await until("!!document.querySelector('dialog[open]')")
  await evaluate("document.querySelector('dialog button').click()")
  await until("!document.querySelector('dialog')")
  await evaluate("document.querySelector('.clinic-sidebar-footer button:last-child').click()")
  assert.equal(await evaluate("Math.round(document.querySelector('.clinic-sidebar').getBoundingClientRect().width)"), 72)
  await evaluate("document.querySelector('[aria-label=\"Toggle theme\"]').click()")
  assert.equal(await evaluate("document.querySelector('.clinic-workspace').dataset.theme"), 'dark')
  await evaluate("document.querySelector('.clinic-language-toggle').click()")
  await until("document.documentElement.dir === 'rtl'")
  assert.equal(await evaluate("document.querySelector('.clinic-workspace').dir"), 'rtl')
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false })
  await until('document.documentElement.scrollWidth <= innerWidth')
  const mobile = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true })
  await writeFile(join(output, 'mobile-arabic-dark.png'), Buffer.from(mobile.data, 'base64'))
  assert.deepEqual(errors, [], 'No browser runtime exceptions')
  await writeFile(join(output, 'assets.json'), JSON.stringify(reports, null, 2))
  console.log(`PASS: 3 setup states, asset geometry, search, Ctrl K, checklist progress, locking, dialog, collapse, theme, RTL, mobile overflow. Screenshots: ${output}`)
} finally { socket.close() }
