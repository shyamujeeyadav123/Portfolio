import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { navigation } from '../../data/portfolio'
import { personal } from '../../data/personal'
import SocialLinks from '../ui/SocialLinks'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <a className="brand" href="#home">
            <span className="brand-mark">S<span>.</span></span>
            <span className="brand-name">shyamujee<span>yadav</span></span>
          </a>
          <p>Full Stack Web Developer</p>
        </div>
        <div className="footer-nav">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </div>
        <div className="footer-social">
          <SocialLinks compact />
          <a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUp size={16} /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} {personal.name}. All rights reserved.</span>
        <div className="footer-bottom-links">
          <a href={`mailto:${personal.email}`}><Mail size={13} /> {personal.email}</a>
          <a href="#home">Designed with care <ArrowUpRight size={13} /></a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
