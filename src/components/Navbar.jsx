import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">SYED.MUJTABA</a>
        <ul className="nav-links">
          <li><a href="#works">Projects</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Expertise</a></li>
          <li><a href="#contact" className="nav-cta">Hire Me</a></li>
        </ul>
      </div>
    </nav>
  )
}
