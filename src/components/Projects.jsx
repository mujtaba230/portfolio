import { useEffect, useRef } from 'react'

// Animated DAG canvas for the featured project card
function DagCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const c = ref.current
    if (!c) return
    c.width = c.offsetWidth || 900
    c.height = c.offsetHeight || 460
    const ctx = c.getContext('2d')
    const W = c.width, H = c.height

    const ACCENT = 'rgba(200,245,58,'
    let dash = 0
    const nodes = [
      { x: .1, y: .38, l: 'AWS S3', a: true },
      { x: .1, y: .6, l: 'Fivetran', a: false },
      { x: .35, y: .49, l: 'Apache Airflow', a: true },
      { x: .6, y: .3, l: 'Snowflake (DWH)', a: true, big: true },
      { x: .6, y: .62, l: 'PostgreSQL', a: false },
      { x: .85, y: .49, l: 'dbt Models', a: true },
    ]
    const edges = [[0,2],[1,2],[2,3],[2,4],[3,5],[4,5]]

    function rr(c, x, y, w, h, r) {
      c.beginPath()
      c.moveTo(x+r,y); c.lineTo(x+w-r,y)
      c.quadraticCurveTo(x+w,y,x+w,y+r)
      c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h)
      c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r)
      c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y)
    }

    let t = 0, af
    function draw() {
      af = requestAnimationFrame(draw)
      ctx.clearRect(0,0,W,H)
      ctx.fillStyle = '#0d1117'; ctx.fillRect(0,0,W,H)
      ctx.strokeStyle = 'rgba(30,50,30,.3)'; ctx.lineWidth = .5
      for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke() }
      for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke() }
      t += .01
      const g = ctx.createRadialGradient(W*.5,H*.5,0,W*.5,H*.5,W*.45)
      g.addColorStop(0,`rgba(200,245,58,${.05+.02*Math.sin(t)})`)
      g.addColorStop(1,'rgba(200,245,58,0)')
      ctx.fillStyle = g; ctx.fillRect(0,0,W,H)
      edges.forEach(([a,b]) => {
        const p1=nodes[a],p2=nodes[b]
        const x1=p1.x*W,y1=p1.y*H,x2=p2.x*W,y2=p2.y*H
        const bright=p1.a&&p2.a
        ctx.save(); ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2)
        ctx.strokeStyle=bright?ACCENT+'.55)':'rgba(70,70,70,.35)'
        ctx.lineWidth=bright?1.5:1; ctx.setLineDash([7,5]); ctx.lineDashOffset=dash
        ctx.stroke(); ctx.restore()
      })
      dash -= .6
      nodes.forEach((n,i) => {
        const x=n.x*W,y=n.y*H,w=n.big?110:90,h=n.big?34:28
        if (n.a) {
          const g2=ctx.createRadialGradient(x,y,0,x,y,40)
          g2.addColorStop(0,'rgba(200,245,58,.18)'); g2.addColorStop(1,'rgba(200,245,58,0)')
          ctx.fillStyle=g2; ctx.fillRect(x-50,y-50,100,100)
        }
        ctx.fillStyle=n.a?'rgba(14,24,6,.95)':'rgba(18,18,18,.9)'
        ctx.strokeStyle=n.a?`rgba(200,245,58,${.7+.3*Math.sin(t+i)})`:'rgba(55,55,55,.7)'
        ctx.lineWidth=n.a?1.5:1
        rr(ctx,x-w/2,y-h/2,w,h,4); ctx.fill(); ctx.stroke()
        ctx.fillStyle=n.a?'#c8f53a':'#777'
        ctx.font=`${n.big?'600':'400'} 11px 'DM Mono',monospace`
        ctx.textAlign='center'; ctx.textBaseline='middle'
        ctx.fillText(n.l,x,y)
      })
      ctx.fillStyle='rgba(200,245,58,.5)'; ctx.font='10px DM Mono,monospace'; ctx.textAlign='left'
      ctx.fillText('● DATA PIPELINE ACTIVE  |  Latency < 12ms',20,H-18)
    }
    draw()
    return () => cancelAnimationFrame(af)
  }, [])

  return <canvas ref={ref} style={{ width:'100%', height:'100%' }} />
}

// Animated bar chart for analytics project
function BarCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    c.width = c.offsetWidth || 440; c.height = c.offsetHeight || 270
    const ctx = c.getContext('2d')
    const W = c.width, H = c.height
    const bars = [{h:.42,q:"Q1'23"},{h:.54,q:"Q2'23"},{h:.66,q:"Q3'23"},
      {h:.76,q:"Q4'23"},{h:.84,q:"Q1'24"},{h:.92,q:"Q2'24"},{h:1,q:"Q3'24"}]
    let anim = 0, af

    function draw() {
      af = requestAnimationFrame(draw)
      ctx.clearRect(0,0,W,H)
      ctx.fillStyle='#0a0a0f'; ctx.fillRect(0,0,W,H)
      ctx.fillStyle='rgba(200,245,58,.7)'; ctx.font='10px DM Mono,monospace'; ctx.textAlign='left'
      ctx.fillText('SNOWFLAKE TERABYTES INGESTED (Monthly)',16,22)
      const p=Math.min(anim/80,1)
      const bw=34,gap=12,ox=24,oy=36,ch=H-oy-40
      bars.forEach((b,i) => {
        const x=ox+i*(bw+gap); const bh=b.h*ch*p; const done=i<4
        if (!done||i===bars.length-1) {
          const g=ctx.createLinearGradient(x,H-40-bh,x,H-40)
          g.addColorStop(0,'rgba(200,245,58,.9)'); g.addColorStop(1,'rgba(200,245,58,.3)')
          ctx.fillStyle=g
        } else { ctx.fillStyle='rgba(30,50,10,.8)' }
        ctx.fillRect(x,H-40-bh,bw,bh)
        ctx.strokeStyle=done?'rgba(200,245,58,.25)':'rgba(200,245,58,.8)'; ctx.lineWidth=.8
        ctx.strokeRect(x,H-40-bh,bw,bh)
        ctx.fillStyle='rgba(120,120,120,.7)'; ctx.font='9px DM Mono,monospace'; ctx.textAlign='center'
        ctx.fillText(b.q,x+bw/2,H-20)
      })
      ctx.strokeStyle='rgba(200,245,58,.15)'; ctx.lineWidth=.5
      for (let i=1;i<=4;i++) {
        const y=H-40-ch*(i/4)
        ctx.beginPath(); ctx.moveTo(16,y); ctx.lineTo(W-16,y); ctx.stroke()
      }
      ctx.fillStyle='rgba(200,245,58,.8)'; ctx.font='bold 11px DM Mono,monospace'; ctx.textAlign='left'
      ctx.fillText('↑ 100% Extraction Precision  |  Zero Downtime',16,H-4)
      if (anim < 90) anim++
    }
    draw()
    return () => cancelAnimationFrame(af)
  }, [])
  return <canvas ref={ref} style={{ width:'100%', height:'100%' }} />
}

// Kafka stream visualization
function StreamCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    c.width = c.offsetWidth || 440; c.height = c.offsetHeight || 270
    const ctx = c.getContext('2d')
    const W = c.width, H = c.height
    const lanes=['Apache Kafka','Spark Streaming','Snowpipe Ingest','Snowflake Cortex']
    const colors=['rgba(60,130,255,.7)','rgba(60,130,255,.7)','rgba(200,245,58,.9)','rgba(60,130,255,.7)']
    let packets=[], t=0, af
    const spawnInterval = setInterval(() => {
      const lane=Math.floor(Math.random()*4)
      packets.push({ lane, x:-60, w:Math.random()*36+30, speed:Math.random()*.8+1.2 })
    }, 220)

    function draw() {
      af = requestAnimationFrame(draw)
      ctx.clearRect(0,0,W,H); ctx.fillStyle='#080b0f'; ctx.fillRect(0,0,W,H)
      t += .01
      ctx.fillStyle='rgba(200,245,58,.7)'; ctx.font='10px DM Mono,monospace'; ctx.textAlign='left'
      ctx.fillText('REAL-TIME SYSTEM ARCHITECTURE',16,20)
      ctx.fillStyle='rgba(200,245,58,.9)'
      ctx.beginPath(); ctx.arc(W-20,14,4,0,Math.PI*2); ctx.fill()
      const laneH=36,laneGap=10,oy=36
      
      // 1. Draw base lanes
      lanes.forEach((l,i) => {
        const y=oy+i*(laneH+laneGap)
        ctx.fillStyle='rgba(12,22,30,.85)'; ctx.strokeStyle=colors[i]; ctx.lineWidth=.8
        ctx.beginPath(); ctx.roundRect(12,y,W-24,laneH,3); ctx.fill(); ctx.stroke()
      })
      
      // 2. Draw moving packets
      packets = packets.filter(p => {
        const y=oy+p.lane*(laneH+laneGap); p.x+=p.speed
        if (p.x>W+70) return false
        ctx.fillStyle=p.lane===2?'rgba(30,50,10,.9)':'rgba(15,25,40,.9)'
        ctx.strokeStyle=colors[p.lane]; ctx.lineWidth=.7
        ctx.beginPath(); ctx.roundRect(p.x,y+6,p.w,laneH-12,3); ctx.fill(); ctx.stroke()
        return true
      })

      // 3. Draw solid label mask and text on top
      lanes.forEach((l,i) => {
        const y=oy+i*(laneH+laneGap)
        // Opaque background mask to hide packets sliding directly under text
        ctx.fillStyle='#080b0f'
        ctx.beginPath(); ctx.roundRect(13, y+2, 110, laneH-4, 0); ctx.fill()
        
        // Label text
        ctx.fillStyle=colors[i]; ctx.font='9px DM Mono,monospace'; ctx.textAlign='left'
        ctx.fillText(l,22,y+21)
      })
      ctx.fillStyle='rgba(200,245,58,.6)'; ctx.font='10px DM Mono,monospace'; ctx.textAlign='left'
      ctx.fillText(`Near Real-Time  |  PostgreSQL Ready  |  ETL Reliability 100%`,16,H-8)
    }
    draw()
    return () => { cancelAnimationFrame(af); clearInterval(spawnInterval) }
  }, [])
  return <canvas ref={ref} style={{ width:'100%', height:'100%' }} />
}

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)
const SmArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
    <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)

export default function Projects() {
  return (
    <section id="works">
      <div className="w-header rv">
        <div>
          <div className="s-label">Featured Projects</div>
          <h2 className="w-title">Engineered for.<br />Scale.</h2>
        </div>
        <p className="w-sub">End-to-end data infrastructure and full-stack architecture built for real-world volume.</p>
      </div>

      <div className="p-grid">
        {/* Big card */}
        <div className="p-card rv">
          <a href="#">
            <div className="p-img">
              <div className="p-img-inner"><DagCanvas /></div>
            </div>
            <div className="p-tags">
              <span className="tag">Data Engineering</span><span className="tag">Apache Spark</span>
              <span className="tag">Python</span><span className="tag">Snowflake</span><span className="tag">dbt</span>
            </div>
            <div className="p-name">Enterprise Data Platform</div>
            <p className="p-desc">Architected an end-to-end streaming + batch pipeline processing terabytes of data daily. Integrated robust Python ETL workflows reducing reporting latency to near zero.</p>
            <div className="p-arr"><ArrowIcon /></div>
          </a>
        </div>

        <div className="p-card rv rv-1">
          <a href="#">
            <div className="p-img">
              <div className="p-img-inner"><BarCanvas /></div>
            </div>
            <div className="p-tags"><span className="tag">Full Stack</span><span className="tag">React.js</span><span className="tag">FastAPI</span></div>
            <div className="p-name">Automated Document Intelligence</div>
            <p className="p-desc">End-to-end full-stack system extracting structured data from documents. FastAPI backend handling custom OCR pipelines with a React.js client interface.</p>
            <div className="p-arr"><ArrowIcon /></div>
          </a>
        </div>

        <div className="p-card rv rv-2">
          <a href="#">
            <div className="p-img">
              <div className="p-img-inner"><StreamCanvas /></div>
            </div>
            <div className="p-tags"><span className="tag">Event Streaming</span><span className="tag">Kafka</span><span className="tag">PostgreSQL</span></div>
            <div className="p-name">Real-Time Processing Pipeline</div>
            <p className="p-desc">Scalable pipeline to ingest, transform, and analyze high-volume data streams in real-time using modern Cloud backends.</p>
            <div className="p-arr"><ArrowIcon /></div>
          </a>
        </div>
      </div>

      <div className="p-list" style={{ marginTop: 2 }}>
        {[
          { yr: '2023', name: 'Microservices Redesign', tags: ['Flask','Docker','AWS API'], meta: 'Zero-downtime migration' },
          { yr: '2022', name: 'NoSQL DB Optimization', tags: ['MongoDB','Redis'], meta: 'Query speeds +60%' },
          { yr: '2022', name: 'Automated CI/CD', tags: ['GitHub Actions','PyTest'], meta: 'Faster releases' },
          { yr: '2021', name: 'BSCS Capstone', tags: ['React','Node.js'], meta: 'Graduated National University of Computer and Emerging Sciences' },
        ].map((p, i) => (
          <div className={`lp rv rv-${i}`} key={p.name}>
            <div className="lp-left">
              <span className="lp-yr">{p.yr}</span>
              <span className="lp-name">{p.name}</span>
              <div className="lp-tags">
                {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
            </div>
            <div className="lp-right">
              <span className="lp-meta">{p.meta}</span>
              <div className="lp-arr"><SmArrowIcon /></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
