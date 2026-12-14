import { Code2, Database, PanelsTopLeft, Server, Wrench } from 'lucide-react'
import { skillGroups } from '../../data/portfolio'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const icons = { PanelsTopLeft, Server, Database, Wrench }

function Skills() {
  return (
    <section className="content-section page-shell skills-section" id="skills">
      <Reveal><SectionHeading eyebrow="Tools of the trade" title="A versatile toolkit." description="The technologies I use to turn ideas into reliable digital products." /></Reveal>
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.icon]
          return (
            <Reveal key={group.name} delay={index * 0.06}>
              <GlassCard className="skill-card">
                <div className="skill-card-heading">
                  <span className="skill-icon"><Icon size={19} /></span>
                  <h3>{group.name}</h3>
                  <Code2 size={14} className="skill-card-mark" />
                </div>
                <div className="skill-tags">
                  {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
                </div>
              </GlassCard>
            </Reveal>
          )
        })}
      </div>
      <p className="skills-note"><span /> Always learning, always building.</p>
    </section>
  )
}

export default Skills
