import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import ClinicIcon from './ClinicIcon'
import '../styles/clinic-select.css'

export default function ClinicSelect({ options = [], value, defaultValue, onChange, name, id, required = false, disabled = false, indicator, placeholder, ...props }) {
  const generatedId = useId()
  const controlId = id ?? generatedId
  const menuId = `${controlId}-options`
  const items = options.map(option => typeof option === 'string' ? { value: option, label: option } : { ...option, value: String(option.value) })
  const [internalValue,setInternalValue] = useState(defaultValue ?? items[0]?.value ?? '')
  const requestedValue = String(value ?? internalValue)
  const selectedValue = value === undefined && !items.some(item => item.value === requestedValue) ? items.find(item => !item.disabled)?.value ?? '' : requestedValue
  const selectedIndex = items.findIndex(item => item.value === selectedValue)
  const [open,setOpen] = useState(false)
  const [active,setActive] = useState(0)
  const [invalid,setInvalid] = useState(false)
  const [position,setPosition] = useState(null)
  const [portalTarget,setPortalTarget] = useState(null)
  const [rtl,setRtl] = useState(false)
  const root = useRef(null)
  const trigger = useRef(null)
  const native = useRef(null)
  const menu = useRef(null)
  const typeahead = useRef({ text: '', at: 0 })

  function popupPosition() {
    const rect = trigger.current.getBoundingClientRect()
    const viewportWidth = Math.min(document.documentElement.clientWidth,document.body.clientWidth)
    const viewportLeft = document.documentElement.clientLeft
    const width = Math.min(Math.max(rect.width,220),viewportWidth - 16)
    const below = window.innerHeight - rect.bottom - 14
    const above = rect.top - 14
    const upwards = below < 160 && above > below
    const height = Math.min(288,Math.max(80,upwards ? above : below),items.length * 42 + 16 + (invalid ? 36 : 0))
    const rtl = getComputedStyle(root.current).direction === 'rtl'
    return { left: Math.max(viewportLeft + 8,Math.min(rtl ? rect.right - width : rect.left,viewportLeft + viewportWidth - width - 8)), top: upwards ? Math.max(8,rect.top - height - 6) : Math.max(8,rect.bottom + 6), width, maxHeight: height }
  }
  function show() {
    if (disabled || !items.length) return
    trigger.current.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    setPortalTarget(root.current.closest('dialog') ?? root.current.closest('.clinic-workspace'))
    setRtl(getComputedStyle(root.current).direction === 'rtl')
    setActive(selectedIndex >= 0 && !items[selectedIndex].disabled ? selectedIndex : Math.max(0,items.findIndex(item => !item.disabled)))
    setPosition(popupPosition())
    setOpen(true)
  }
  function choose(index) {
    const item = items[index]
    if (!item || item.disabled) return
    native.current.value = item.value
    native.current.dispatchEvent(new Event('change',{ bubbles: true }))
    setOpen(false)
    trigger.current.focus()
  }
  function move(direction) {
    let next = active
    for (let attempt = 0; attempt < items.length; attempt++) {
      next = (next + direction + items.length) % items.length
      if (!items[next].disabled) { setActive(next); break }
    }
  }
  function keyDown(event) {
    if (['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault()
      if (!open) show()
      else if (event.key === 'Home') setActive(Math.max(0,items.findIndex(item => !item.disabled)))
      else if (event.key === 'End') setActive(items.findLastIndex(item => !item.disabled))
      else move(event.key === 'ArrowDown' ? 1 : -1)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (open) choose(active); else show()
    } else if (event.key === 'Escape' && open) {
      event.preventDefault(); event.stopPropagation(); setOpen(false)
    } else if (event.key === 'Tab') {
      setOpen(false)
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault()
      const now = Date.now()
      const text = now - typeahead.current.at > 750 ? event.key : typeahead.current.text + event.key
      typeahead.current = { text: text.toLowerCase(), at: now }
      const found = items.findIndex(item => !item.disabled && String(item.label).toLowerCase().startsWith(text.toLowerCase()))
      if (!open) show()
      if (found >= 0) setActive(found)
    }
  }
  useEffect(() => {
    if (!open) return
    const outside = event => { if (!root.current?.contains(event.target) && !menu.current?.contains(event.target)) setOpen(false) }
    const reposition = () => {
      if (!trigger.current) return
      const rect = trigger.current.getBoundingClientRect()
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) setOpen(false)
      else setPosition(popupPosition())
    }
    document.addEventListener('pointerdown',outside,true)
    window.addEventListener('resize',reposition)
    window.addEventListener('scroll',reposition,true)
    return () => { document.removeEventListener('pointerdown',outside,true); window.removeEventListener('resize',reposition); window.removeEventListener('scroll',reposition,true) }
  })
  useEffect(() => { if (open) menu.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' }) },[active,open])

  return <span className="clinic-select" ref={root}>
    <select ref={native} className="clinic-select-native" aria-hidden="true" tabIndex={-1} name={name} value={selectedValue} required={required} disabled={disabled} onChange={event => { if (value === undefined) setInternalValue(event.target.value); setInvalid(false); onChange?.(event) }} onInvalid={event => { event.preventDefault(); setInvalid(true); trigger.current.focus(); show() }}>
      {placeholder && <option value="" disabled />}
      {items.map(item => <option key={item.value} value={item.value} disabled={item.disabled}>{item.label}</option>)}
    </select>
    <button {...props} ref={trigger} id={controlId} type="button" className="clinic-select-trigger" role="combobox" aria-haspopup="listbox" aria-expanded={open && !disabled} aria-controls={open ? menuId : undefined} aria-activedescendant={open ? `${menuId}-${active}` : undefined} aria-required={required || undefined} aria-invalid={invalid || props['aria-invalid'] || undefined} disabled={disabled} onClick={() => open ? setOpen(false) : show()} onKeyDown={keyDown}>
      <span>{items[selectedIndex]?.label ?? placeholder ?? ''}</span>{indicator ?? <ClinicIcon name="down" />}
    </button>
    {open && !disabled && portalTarget && createPortal(<div ref={menu} className="clinic-select-menu" style={position}>
      {invalid && <p className="clinic-select-validation" role="alert">{rtl ? 'اختر قيمة من القائمة.' : 'Please select an option.'}</p>}
      <div id={menuId} role="listbox" aria-labelledby={controlId}>{items.map((item,index) => <div key={item.value} id={`${menuId}-${index}`} role="option" aria-selected={item.value === selectedValue} aria-disabled={item.disabled || undefined} data-active={index === active} className="clinic-select-option" onMouseDown={event => event.preventDefault()} onMouseEnter={() => !item.disabled && setActive(index)} onClick={() => choose(index)}>{item.label}</div>)}</div>
    </div>,portalTarget)}
  </span>
}
