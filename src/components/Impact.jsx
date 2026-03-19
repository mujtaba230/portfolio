export default function Impact() {
  const cards = [
    { org: 'Architecture', items: ['Production APIs', 'Real-time inference', 'Microservices'] },
    { org: 'AI / ML', items: ['LLM & RAG systems', 'Document Intelligence', 'CV & NLP Pipelines'] },
    { org: 'Database', items: ['PostgreSQL & MongoDB', 'Optimized indexing', 'High-performance queries'] },
    { org: 'DevOps', items: ['AWS & Docker', 'CI/CD Automation', 'Secure Deployments'] },
  ]

  return (
    <section id="awards" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <div className="s-label rv">Recognition &amp; Impact</div>
      <h2 className="w-title rv" style={{ marginBottom: 56 }}>
        To truly scale,<br />you have to architect<br />differently.
      </h2>
      <div className="aw-grid rv">
        {cards.map(c => (
          <div className="aw-card" key={c.org}>
            <div className="aw-org">{c.org}</div>
            <div className="aw-items">
              {c.items.map(it => <div className="aw-item" key={it}>{it}</div>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
