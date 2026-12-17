import VisitIcon from './VisitIcon'
export default function VisitStatusBadge({status,t}){
  const tone=status==='Waiting'?'warn':status==='InProgress'?'info':status==='Completed'?'good':'neutral'
  const icon=status==='Waiting'?'waitingDot':status==='InProgress'?'progressDot':'goodDot'
  return <span className={'visit-badge visit-tone-'+tone}>{status!=='Cancelled'&&<VisitIcon name={icon}/>} {t(status)}</span>
}
