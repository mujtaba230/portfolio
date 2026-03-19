const row1 = ['Python','FastAPI','Flask','React.js','Node.js','TypeScript','Next.js','Tailwind CSS','GraphQL','Celery']
const row2 = ['PostgreSQL','MongoDB','SQL / MySQL','Redis','Elasticsearch','AWS (EC2, S3, RDS)','Docker','ChromaDB','LLMs / RAG','GitHub Actions']

export default function Ticker() {
  const doubled = (arr) => [...arr, ...arr]
  return (
    <div id="ticker">
      <div className="t-row t-row-1">
        {doubled(row1).map((item, i) => (
          <div className="t-item" key={i}>{item}<span className="t-sep" /></div>
        ))}
      </div>
      <div className="t-row t-row-2">
        {doubled(row2).map((item, i) => (
          <div className="t-item" key={i}>{item}<span className="t-sep" /></div>
        ))}
      </div>
    </div>
  )
}
