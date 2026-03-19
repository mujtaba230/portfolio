export default function Hero() {
  return (
    <div id="hero">
      {/* Color spill orbs */}
      <div style={{
        position: 'absolute', top: '-10%', left: '60%',
        width: 600, height: 600,
        background: 'radial-gradient(circle,rgba(200,245,58,.1) 0%,transparent 70%)',
        pointerEvents: 'none', zIndex: 5, animation: 'fl 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', right: '-5%',
        width: 500, height: 500,
        background: 'radial-gradient(circle,rgba(200,245,58,.06) 0%,transparent 70%)',
        pointerEvents: 'none', zIndex: 5, animation: 'fl 6s ease-in-out 3s infinite',
      }} />
      <div style={{
        position: 'absolute', top: '30%', left: '-5%',
        width: 400, height: 400,
        background: 'radial-gradient(circle,rgba(60,140,255,.05) 0%,transparent 70%)',
        pointerEvents: 'none', zIndex: 5,
      }} />

      {/* Floating chips */}
      <div className="chip chip-1">Data Engineering</div>
      <div className="chip chip-2">Apache Spark & dbt</div>
      <div className="chip chip-3">Python & FastAPI</div>
      <div className="chip chip-4">AWS & Cloud Infra</div>

      <div className="hero-content">
        <div className="hero-tag">
          <div className="line" />
          <span>Data Engineer</span>
          <span>·</span>
          <span>Full Stack Python</span>
          <span>·</span>
          <span>Cloud Native</span>
        </div>

        <h1 className="hero-h1">
          <span className="h1-line"><span className="h1-word">Building</span></span>
          <span className="h1-line">
            <span className="h1-word acc">AI & Data</span>&nbsp;
            <span className="h1-word">Systems</span>
          </span>
          <span className="h1-line">
            <span className="h1-word">That</span>{' '}
            <span className="h1-word acc-glow">Scale.</span>
          </span>
        </h1>

        <div className="hero-bot">
          <p className="hero-desc">
            Data Engineer and Full Stack Python developer specializing in large-scale data pipelines, 
            analytics infrastructure, and robust backend systems — turning raw data into production-grade applications.
          </p>
          <div className="scroll-rig">
            <div className="s-line" />
            <span>Scroll</span>
          </div>
        </div>
      </div>
    </div>
  )
}
