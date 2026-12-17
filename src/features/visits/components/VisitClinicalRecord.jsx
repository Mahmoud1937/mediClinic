import {VisitSection} from './VisitSummary'
export default function VisitClinicalRecord({visit,t,tab='summary'}){
  if(tab!=='summary')return <VisitSection title={t(tab)} icon="clinical">
    {visit.clinical[tab]?.length?<div className="visit-clinical-rows">{visit.clinical[tab].map((record,index)=><article key={record.id??index}>{record.code&&<strong>{record.code} </strong>}{record.text??record.name??record.title}</article>)}</div>:<p className="visit-muted">{t('noRecords')}</p>}
  </VisitSection>
  return <VisitSection title={t('clinical')} subtitle={t('clinicalHint')} icon="clinical">
    <dl className="visit-clinical-summary"><div><dt>{t('complaint')}</dt><dd>{visit.clinical.consultation[0]?.text??<span className="visit-muted">{t('notProvided')}</span>}</dd></div>
      <div><dt>{t('diagnoses')}</dt><dd>{visit.clinical.diagnoses.length?visit.clinical.diagnoses.map((record,index)=><span className={'visit-small-tag '+(record.isPrimary?'visit-tone-info':'visit-tone-neutral')} key={index}>{record.code} {record.text}</span>):<span className="visit-muted">{t('notRecorded')}</span>}</dd></div>
      <div><dt>{t('latestVitals')}</dt><dd>{visit.clinical.vitals.at(-1)?.text??<span className="visit-muted">{t('notProvided')}</span>}</dd></div>
    </dl>
  </VisitSection>
}
