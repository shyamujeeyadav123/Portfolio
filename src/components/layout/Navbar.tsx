import { Download, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navigation } from '../../data/portfolio'
import { personal } from '../../data/personal'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label="Shyamujee Yadav, home">
          <span className="brand-mark">S<span>.</span></span>
          <span className="brand-name">shyamujee<span>yadav</span></span>
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div id="primary-navigation" className={`nav-content${menuOpen ? ' nav-content--open' : ''}`}>
          <div className="nav-links">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
          {personal.resumeUrl ? (
            <a className="button button--small button--outline" href={personal.resumeUrl} download = "Shyamujee_Yadav_Resume.pdf">
              <Download size={15} /> Resume
            </a>
          ) : (
            <button className="button button--small button--outline button--unavailable" type="button" disabled title="Add a resume PDF URL in src/data/personal.ts">
              <Download size={15} /> Resume
            </button>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
