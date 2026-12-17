import {useEffect,useId,useRef} from 'react'
import ClinicButton from './ClinicButton'
import DirectoryIcon from './DirectoryIcon'

export default function DirectoryDialog({title,children,onClose,onSubmit,actionLabel,cancelLabel='Cancel',closeLabel='Close',busy=false,danger=false,sheet=false,width=560,smallActions=false}){
  const ref=useRef(null),id=useId()
  useEffect(()=>{const element=ref.current;element.showModal();return()=>{if(element.open)element.close()}},[])
  const close=()=>{if(!busy)onClose()}
  return <dialog ref={ref} className={`directory-dialog${sheet?' directory-sheet':''}${smallActions?' directory-small-actions':''}`} style={{'--dialog-width':width+'px'}} aria-labelledby={id}
    onCancel={event=>{event.preventDefault();close()}}>
    <form noValidate onSubmit={onSubmit??(event=>{event.preventDefault();close()})} aria-busy={busy}>
      <header><h2 id={id}>{title}</h2><button type="button" className="directory-icon-button" onClick={close} disabled={busy} aria-label={closeLabel}><DirectoryIcon name="close"/></button></header>
      <div className="directory-dialog-body">{children}</div>
      <footer><ClinicButton size={smallActions?'small':'medium'} onClick={close} disabled={busy}>{cancelLabel}</ClinicButton>
        {actionLabel&&<ClinicButton size={smallActions?'small':'medium'} type="submit" className={danger?'directory-danger':''} variant={danger?'secondary':'primary'} disabled={busy}>{actionLabel}</ClinicButton>}</footer>
    </form>
  </dialog>
}
