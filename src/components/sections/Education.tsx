import { GraduationCap } from 'lucide-react'
import { education } from '../../data/portfolio'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

function Education() {
  return (
    <section className="content-section page-shell education-section" id="education">
      <Reveal><SectionHeading eyebrow="The foundation" title="Education." /></Reveal>
      <Reveal>
        <GlassCard className="education-card">
          <div className="education-icon"><GraduationCap size={24} /></div>
          <div className="education-details">
            <span className="education-label">Bachelor of Technology</span>
            <h3>{education.degree} · {education.branch}</h3>
            <p>Computer Science and Engineering</p>
          </div>
          <span className="education-batch">{education.batch}</span>
        </GlassCard>
      </Reveal>
    </section>
  )
}

export default Education
