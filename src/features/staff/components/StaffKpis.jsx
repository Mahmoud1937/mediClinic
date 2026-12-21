import StaffIcon from './StaffIcon'
export default function StaffKpis({items}){return <div className="staff-kpis">{items.map(item=><button key={item.label} className="staff-kpi" onClick={item.onClick} type="button"><span><i><StaffIcon name={item.icon}/></i>{item.label}</span><strong>{item.value}</strong><small>{item.hint}</small></button>)}</div>}
