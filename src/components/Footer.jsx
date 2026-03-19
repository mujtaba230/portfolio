export default function Footer() {
  return (
    <footer>
      <div className="ft-grid">
        <div>
          <div className="ft-brand">Syed.<br />Mujtaba.</div>
          <div className="ft-tag">Building Tomorrow's<br />Intelligence — Today</div>
        </div>
        <div>
          <div className="ft-ct">Navigation</div>
          <ul className="ft-links">
            <li><a href="#works">Projects</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Expertise</a></li>
            <li><a href="#contact">Hire Me</a></li>
          </ul>
        </div>
        <div>
          <div className="ft-ct">Connect</div>
          <ul className="ft-links">
            <li><a href="#">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/syed-mujtaba-" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="#">Medium / Blog</a></li>
            <li><a href="mailto:mujtabasyed486@gmail.com">mujtabasyed486@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div className="ft-bot">
        <div className="ft-copy">©2026 Syed Mujtaba. All Rights Reserved.</div>
        <div className="ft-loc">Working from<br /><span>Lahore, PK</span> &amp; Remote Worldwide</div>
      </div>
    </footer>
  )
}
