export default function ClinicProfileSkeleton({ copy }) {
  return <section className="cp-loading" role="status" aria-busy="true" aria-label={copy.loading}>
    <h1>{copy.title}</h1><div className="cp-skeleton">{Array.from({ length: 5 }, (_, row) =>
      <div className="cp-skeleton-row" key={row}>{Array.from({ length: 6 }, (_, index) => <span key={index} />)}</div>)}</div>
  </section>
}
