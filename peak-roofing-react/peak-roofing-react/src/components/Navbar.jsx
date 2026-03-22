import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="logo">
            <span className="logo-icon">▲</span>
            <span className="logo-text">
              PEAK ROOFING<br />
              <span className="logo-subtext">CO. — DALLAS, TX</span>
            </span>
          </Link>
          <ul className="nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/services">SERVICES</Link></li>
            <li><Link to="/about">ABOUT</Link></li>
            <li><Link to="/contact">CONTACT</Link></li>
          </ul>
          <div className="nav-cta">
            <a href="tel:2145550199" className="phone-link">(214) 555-0199</a>
            <Link to="/contact" className="cta-button">FREE QUOTE</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
