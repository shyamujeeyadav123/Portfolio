import { ArrowUpRight, Blocks, Lightbulb, Target } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import GlassCard from '../ui/GlassCard'

const principles = [
  { icon: Blocks, title: 'End-to-end thinking', text: 'I enjoy connecting thoughtful interfaces with dependable APIs and data.' },
  { icon: Lightbulb, title: 'Curious by nature', text: 'I keep learning through hands-on work and solving practical challenges.' },
  { icon: Target, title: 'Built for people', text: 'My focus is on clear, responsive experiences that solve real-world needs.' },
]

function About() {
  return (
    <section className="content-section page-shell" id="about">
      <Reveal><SectionHeading eyebrow="A little about me" title="Curiosity turned into code." /></Reveal>
      <div className="about-layout">
        <Reveal className="about-copy">
          <p className="about-lead">I’m a developer who loves bringing ideas to life through <span>useful, well-crafted software.</span></p>
          <p>
            I’m a Full Stack Web Developer specializing in the MERN stack and React Native. My journey has taken me from building responsive interfaces to working across APIs, databases, and mobile applications.
          </p>
          <p>
            I approach each problem by understanding the people and workflow behind it, then breaking the work into clear, maintainable pieces. I’m especially interested in building real-world applications that make everyday processes simpler.
          </p>
          <a className="inline-link" href="#experience">More about my journey <ArrowUpRight size={15} /></a>
        </Reveal>
        <div className="principle-grid">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <GlassCard className="principle-card">
                <span className="principle-icon"><Icon size={19} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
