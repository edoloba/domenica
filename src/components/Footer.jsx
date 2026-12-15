import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer({ bgVisible, onWorkEnter, onWorkLeave, onWorkClick }) {
  return (
    <div className="site-footer">
      {/* Blurred strip behind WORK once a project/edition page has scrolled —
          see .footer-bg in Footer.css. */}
      <div className={`footer-bg${bgVisible ? ' is-visible' : ''}`} />
      <div className="footer-left">
        <span
          className="footer-label footer-work"
          onMouseEnter={onWorkEnter}
          onMouseLeave={onWorkLeave}
          onClick={onWorkClick}
        >
          WORK
        </span>
        {/* <span className="footer-sep">|</span> */}
        {/* <span className="footer-label">ARCHIVE</span> */}
      </div>
      <div>
        <Link to="/archive" className="footer-label">ARCHIVE</Link>
      </div>
      {/* <a
        href="https://www.linkedin.com/in/edoardo-lovino/"
        target="_blank"
        rel="noreferrer"
        className="footer-label footer-credit"
      >
        DEVELOPED BY EDOARDO LOVINO
      </a> */}
    </div>
  )
}
