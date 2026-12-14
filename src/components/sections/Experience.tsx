import { MapPin } from 'lucide-react'
import { experience } from '../../data/experience'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

function Experience() {
  return (
    <section className="content-section page-shell" id="experience">
      <Reveal><SectionHeading eyebrow="Where I’ve contributed" title="Experience that shaped me." description="Hands-on opportunities to learn, collaborate, and build." /></Reveal>
      <div className="timeline">
        {experience.map((item, index) => (
          <Reveal key={item.company} delay={index * 0.1} className="timeline-item">
            <div className="timeline-marker"><span /></div>
            <GlassCard className="experience-card">
              <div className="experience-topline">
                <span className="experience-date">{item.dates}</span>
                {item.duration && <span className="experience-duration">{item.duration}</span>}
                <span className="experience-location"><MapPin size={13} /> {item.location}</span>
              </div>
              <h3>{item.role}</h3>
              <span className="company-link">{item.company}</span>
              {item.projectName && (
                <div className="experience-project">
                  <strong>{item.projectName}</strong>
                  {item.projectDescription && <p>{item.projectDescription}</p>}
                </div>
              )}
              {item.technologies && (
                <div className="experience-technologies" aria-label="Technologies used">
                  {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              )}
              <ul>
                {item.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Experience
