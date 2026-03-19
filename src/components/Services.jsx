const services = [
  {
    num: '01',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path d="M4 7h22M4 15h22M4 23h15" stroke="#c8f53a" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="26" cy="23" r="4" stroke="#c8f53a" strokeWidth="1.4"/>
      </svg>
    ),
    name: 'Data Engineering & Pipelines',
    desc: 'ETL/ELT pipelines, data ingestion workflows, and distributed processing using Spark and Kafka for scalable operations.',
  },
  {
    num: '02',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path d="M15 3C8.37 3 3 8.37 3 15s5.37 12 12 12 12-5.37 12-12S21.63 3 15 3z" stroke="#c8f53a" strokeWidth="1.4"/>
        <path d="M15 3c-3 4-3 20 0 24M15 3c3 4 3 20 0 24" stroke="#c8f53a" strokeWidth="1.4"/>
        <line x1="3" y1="15" x2="27" y2="15" stroke="#c8f53a" strokeWidth="1.4"/>
      </svg>
    ),
    name: 'Cloud Data Warehousing',
    desc: 'Designing and optimizing analytical infrastructure on Snowflake, BigQuery, and Redshift with dbt transformations.',
  },
  {
    num: '03',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <rect x="3" y="3" width="10" height="10" rx="2" stroke="#c8f53a" strokeWidth="1.4"/>
        <rect x="17" y="3" width="10" height="10" rx="2" stroke="#c8f53a" strokeWidth="1.4"/>
        <rect x="3" y="17" width="10" height="10" rx="2" stroke="#c8f53a" strokeWidth="1.4"/>
        <rect x="17" y="17" width="10" height="10" rx="2" stroke="#c8f53a" strokeWidth="1.4"/>
        <line x1="13" y1="8" x2="17" y2="8" stroke="#c8f53a" strokeWidth="1.4"/>
        <line x1="13" y1="22" x2="17" y2="22" stroke="#c8f53a" strokeWidth="1.4"/>
        <line x1="8" y1="13" x2="8" y2="17" stroke="#c8f53a" strokeWidth="1.4"/>
        <line x1="22" y1="13" x2="22" y2="17" stroke="#c8f53a" strokeWidth="1.4"/>
      </svg>
    ),
    name: 'Full Stack Python Backends',
    desc: 'Microservices architecture, RESTful APIs, and full-stack web applications using FastAPI, Flask, React.js, and Node.js.',
  },
  {
    num: '04',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path d="M15 3C8.37 3 3 8.37 3 15s5.37 12 12 12 12-5.37 12-12S21.63 3 15 3z" stroke="#c8f53a" strokeWidth="1.4"/>
        <path d="M15 3c-3 4-3 20 0 24M15 3c3 4 3 20 0 24" stroke="#c8f53a" strokeWidth="1.4"/>
        <line x1="3" y1="15" x2="27" y2="15" stroke="#c8f53a" strokeWidth="1.4"/>
      </svg>
    ),
    name: 'Data Engineering',
    desc: 'ETL pipelines, data ingestion workflows, and schema design for scalable operations across PostgreSQL, MongoDB, and object storage.',
  },
  {
    num: '05',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <circle cx="15" cy="15" r="4" stroke="#c8f53a" strokeWidth="1.4"/>
        <path d="M15 3v4M15 23v4M3 15h4M23 15h4" stroke="#c8f53a" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M7 7l2.8 2.8M20.2 20.2l2.8 2.8M7 23l2.8-2.8M20.2 9.8l2.8-2.8" stroke="#c8f53a" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    name: 'Cloud & Kubernetes',
    desc: 'Deploying robust cloud-native applications on AWS (EC2/EKS/ECS). Containerized with Docker and automated via CI/CD pipelines.',
  },
  {
    num: '06',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path d="M3 19l7-7 5 5 7-10 5 5" stroke="#c8f53a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="3" y="3" width="24" height="24" rx="2" stroke="#c8f53a" strokeWidth="1.4"/>
      </svg>
    ),
    name: 'Computer Vision & NLP',
    desc: 'End-to-end document intelligence systems. Integrating OCR, layout detection, and BERT-based entity extraction for unstructured data.',
  },
]

export default function Services() {
  return (
    <section id="services">
      <div className="sv-h rv">
        <div className="s-label">Expertise</div>
        <h2 className="sv-title">What I<br />Build Best.</h2>
      </div>
      <div className="sv-grid">
        {services.map((s, i) => (
          <div className={`sv-card rv rv-${i % 3}`} key={s.num}>
            <div className="sv-num">{s.num}</div>
            <div className="sv-icon">{s.icon}</div>
            <div className="sv-name">{s.name}</div>
            <p className="sv-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
