import { useEffect, useState, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Projects from './components/Projects'
import About from './components/About'
import Ticker from './components/Ticker'
import Services from './components/Services'
import Impact from './components/Impact'
import Contact from './components/Contact'
import Footer from './components/Footer'
import GlobalBackground from './components/GlobalBackground'

import bgMusic from './assets/Joseph_Beg_-_Old_Era_(mp3.pm).mp3'

function App() {
  const [soundOn, setSoundOn] = useState(false)
  const audioRef = useRef(null)

  // Audio initialization and interaction unlock
  useEffect(() => {
    const unlockAudio = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().then(() => setSoundOn(true)).catch(() => {})
      }
      document.removeEventListener('click', unlockAudio)
      document.removeEventListener('scroll', unlockAudio)
    }

    // Attempt autoplay
    if (audioRef.current) {
      audioRef.current.volume = 0.4 // gentle volume
      audioRef.current.play()
        .then(() => setSoundOn(true))
        .catch(() => {
          // If blocked by browser, wait for next interaction
          document.addEventListener('click', unlockAudio)
          document.addEventListener('scroll', unlockAudio)
        })
    }

    return () => {
      document.removeEventListener('click', unlockAudio)
      document.removeEventListener('scroll', unlockAudio)
    }
  }, [])

  const toggleSound = () => {
    if (!audioRef.current) return
    if (soundOn) {
      audioRef.current.pause()
      setSoundOn(false)
    } else {
      audioRef.current.play().then(() => setSoundOn(true)).catch(() => {})
    }
  }

  // Custom cursor
  useEffect(() => {
    const cur = document.getElementById('cur')
    const ring = document.getElementById('cur-r')
    if (!cur || !ring) return

    let mx = 0, my = 0, rx = 0, ry = 0

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      cur.style.left = mx + 'px'; cur.style.top = my + 'px'
    }
    document.addEventListener('mousemove', onMove)

    let af
    const anim = () => {
      rx += (mx - rx) * 0.11; ry += (my - ry) * 0.11
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px'
      af = requestAnimationFrame(anim)
    }
    anim()

    const els = document.querySelectorAll('a,button,.b-choice,.sk,.p-card,.lp,.sv-card,.stat')
    els.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('hov'))
      el.addEventListener('mouseleave', () => document.body.classList.remove('hov'))
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(af)
    }
  }, [])

  // Scroll reveal
  useEffect(() => {
    const rvEls = document.querySelectorAll('.rv')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('vi'); obs.unobserve(e.target) }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
    )
    rvEls.forEach(r => obs.observe(r))
    return () => obs.disconnect()
  }, [])

  // Parallax chips on scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      document.querySelectorAll('.chip').forEach((c, i) => {
        c.style.transform = `translateY(${y * (0.08 + i * 0.04)}px)`
      })
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <audio ref={audioRef} src={bgMusic} loop />

      {/* Floating Sound Toggle */}
      <button
        onClick={toggleSound}
        className="b-choice"
        style={{
          position: 'fixed', bottom: '32px', right: '32px', zIndex: 9999,
          background: soundOn ? 'var(--accent)' : 'rgba(10,10,10,0.6)',
          color: soundOn ? 'var(--black)' : 'var(--white)',
          backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)',
          padding: '8px 16px', borderRadius: '100px',
          fontFamily: 'var(--font-m)', fontSize: '10px', letterSpacing: '0.1em',
          cursor: 'none', transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)'
          document.body.classList.add('hov')
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)'
          document.body.classList.remove('hov')
        }}
      >
        SOUND [{soundOn ? 'ON' : 'OFF'}]
      </button>

      <GlobalBackground />
      <div className="noise" />
      <div id="cur" />
      <div id="cur-r" />

      <Navbar />
      <Hero />
      <Marquee />
      <Projects />
      <About />
      <Ticker />
      <Services />
      <Impact />
      <Contact />
      <Footer />
    </>
  )
}

export default App
