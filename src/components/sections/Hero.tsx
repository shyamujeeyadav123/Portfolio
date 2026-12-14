import { ArrowDown, ArrowRight, Braces, Code2, Terminal } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { personal } from '../../data/personal'
import SocialLinks from '../ui/SocialLinks'

function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero-section page-shell" id="home">
      <div className="hero-glow hero-glow--one" />
      <div className="hero-glow hero-glow--two" />
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="availability"><span /> Available for opportunities</div>
          <p className="hero-greeting">Hi, I’m <span>{personal.name}</span></p>
          <h1>Building Digital{' '}<br />Experiences That <em>Matter.</em></h1>
          <p className="hero-description">
            Full Stack Web Developer crafting thoughtful web and mobile applications with the MERN stack and React Native.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button--primary">Explore my work <ArrowRight size={16} /></a>
            <a href="#contact" className="button button--text">Let’s connect <ArrowDown size={15} /></a>
          </div>
          <div className="hero-social-row">
            <span className="social-caption">Find me on</span>
            <SocialLinks />
          </div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
          aria-label="Decorative developer code editor illustration"
          role="img"
        >
          <div className="orbit orbit--outer" />
          <div className="orbit orbit--inner" />
          <div className="code-window glass-card">
            <div className="window-top">
              <div className="window-dots"><i /><i /><i /></div>
              <span className="window-title"><Code2 size={12} /> developer.tsx</span>
              <span className="window-status">● live</span>
            </div>
            <div className="code-content">
              <div className="code-line"><span className="line-no">01</span><code><b>const</b> developer = {'{'}</code></div>
              <div className="code-line"><span className="line-no">02</span><code>&nbsp;&nbsp;name: <i>'Shyamujee'</i>,</code></div>
              <div className="code-line"><span className="line-no">03</span><code>&nbsp;&nbsp;role: <i>'Full Stack Developer'</i>,</code></div>
              <div className="code-line"><span className="line-no">04</span><code>&nbsp;&nbsp;stack: [<i>'React'</i>, <i>'Node.js'</i>],</code></div>
              <div className="code-line"><span className="line-no">05</span><code>&nbsp;&nbsp;building: <b>true</b>,</code></div>
              <div className="code-line"><span className="line-no">06</span><code>{'}'}<span className="cursor">|</span></code></div>
            </div>
            <div className="window-footer"><span><Terminal size={12} /> Ready to build</span><span>UTF-8&nbsp; • &nbsp;TypeScript</span></div>
          </div>
          <div className="floating-chip floating-chip--react"><span className="chip-symbol">⚛</span><span>React</span></div>
          <div className="floating-chip floating-chip--node"><Braces size={15} /><span>Node.js</span></div>
          <div className="hero-availability-card glass-card">
            <span className="mini-avatar">SY</span>
            <span><b>Nearly 1 year</b><small>hands-on experience</small></span>
            <span className="mini-pulse" />
          </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
      <div className="hero-index">01 <span /> 07</div>
    </section>
  )
}

export default Hero
