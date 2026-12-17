import { useId, useRef, useState } from 'react'
import ClinicProfileIcon from './ClinicProfileIcon'

export default function ClinicProfileLogoUpload({ logo, error, copy, onChoose, onRemove, disabled }) {
  const id = useId()
  const input = useRef(null)
  const [dragging, setDragging] = useState(false)
  function drop(event) {
    event.preventDefault(); setDragging(false)
    if (!disabled) onChoose(event.dataTransfer.files[0])
  }
  return <div className="cp-field cp-logo-field">
    <label htmlFor={id}>{copy.logo}</label>
    <div className={`cp-dropzone${dragging ? ' is-dragging' : ''}${error ? ' has-error' : ''}`}
      onDragOver={event => { event.preventDefault(); if (!disabled) setDragging(true) }}
      onDragLeave={() => setDragging(false)} onDrop={drop}>
      <input ref={input} id={id} type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" disabled={disabled}
        aria-invalid={!!error} aria-describedby={`${id}-help`} onChange={event => { onChoose(event.target.files[0]); event.target.value = '' }} />
      <ClinicProfileIcon name="upload" /><button type="button" disabled={disabled} onClick={() => input.current.click()}>{copy.chooseFile}</button><span>{copy.dropFile}</span>
    </div>
    <small id={`${id}-help`} className={error ? 'cp-field-error' : ''}>{error || copy.logoHelp}</small>
    {logo && <div className="cp-upload-preview"><img src={logo.dataUrl} alt={copy.logo} /><span>{logo.name}</span><button type="button" onClick={onRemove} disabled={disabled}>{copy.removeLogo}</button></div>}
  </div>
}
