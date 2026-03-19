const items = [
  'Python','FastAPI','Flask','React.js','Node.js','PostgreSQL','MongoDB',
  'Docker','AWS','LLMs','RAG Systems','TypeScript','GraphQL'
]

export default function Marquee() {
  const doubled = [...items, ...items]
  return (
    <div className="mq-wrap">
      <div className="mq-track">
        {doubled.map((item, i) => (
          <div className="mq-item" key={i}>
            <span className="mq-dot" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
