export default function About() {
  const skills = [
    'Apache Spark','Apache Kafka','dbt Core','Snowflake','PostgreSQL','MongoDB',
    'Python','FastAPI','Flask','React.js','Node.js','JavaScript / TypeScript',
    'Docker','Kubernetes','AWS (EC2, S3, RDS)','Airflow','Redis','LLMs / RAG'
  ]

  const stats = [
    { n: '3+', l: 'Years Experience' },
    { n: '10+', l: 'Projects Delivered' },
    { n: '2.4M', l: 'Events/Sec Handled' },
    { n: '100%', l: 'Scalable Architecture' },
  ]

  return (
    <section id="about">
      {/* Ambient background orb */}
      <div style={{
        position:'absolute', top:'20%', right:'-10%',
        width:500, height:500,
        background:'radial-gradient(circle,rgba(200,245,58,.05) 0%,transparent 70%)',
        pointerEvents:'none',
      }} />

      <div className="ab-grid">
        <div className="rv">
          <div className="s-label">About</div>
          <h2 className="ab-h">
            Human<br />
            <span className="acc">Thinker.</span><br />
            Data<br />
            Builder.
          </h2>
        </div>
        <div className="ab-right">
          <p className="ab-desc rv">
            As a Data Engineer with a strong Full Stack Python background, I specialize in architecting data infrastructure that is both highly scalable and operationally beautiful. I've built real-time pipelines, optimized analytical databases, and integrated AI/ML models into robust backend systems.
          </p>
          <p className="ab-desc rv rv-1">
            I believe great data engineering is invisible. Users don't notice your distributed systems or your ETL jobs — they just see answers. Fast, accurate, always on. That's the craft I obsess over.
          </p>
          <div className="stats rv rv-2">
            {stats.map(s => (
              <div className="stat" key={s.l}>
                <div className="stat-n">{s.n}</div>
                <div className="stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sk-wrap rv">
        <div className="sk-t">Tech Stack</div>
        <div className="sk-g">
          {skills.map(s => <span className="sk" key={s}>{s}</span>)}
        </div>
      </div>
    </section>
  )
}
