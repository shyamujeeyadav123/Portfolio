import { ArrowUpRight, Code2, Layers3, ExternalLink, Smartphone, Factory, Utensils } from 'lucide-react'
import { projects, type ProjectVisual } from '../../data/portfolio'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const visuals = {
  restaurant: { Icon: Utensils, title: 'Table 01', subtitle: 'Scan · Order · Enjoy', className: 'preview--restaurant' },
  chat: { Icon: Smartphone, title: 'Messages', subtitle: 'A little closer, in real time.', className: 'preview--chat' },
  monitor: { Icon: Factory, title: 'Operations overview', subtitle: 'Machine health · Live status', className: 'preview--monitor' },
}

function ProjectPreview({ visual }: { visual: ProjectVisual }) {
  const item = visuals[visual]
  return (
    <div className={`project-preview ${item.className}`} aria-hidden="true">
      <div className="preview-toolbar"><span /><span /><span /><i>preview / 0{visual === 'restaurant' ? '1' : visual === 'chat' ? '2' : '3'}</i></div>
      <div className="preview-body">
        <div className="preview-mark"><item.Icon size={18} /></div>
        <div className="preview-title">{item.title}</div>
        <div className="preview-subtitle">{item.subtitle}</div>
        {visual === 'restaurant' && <div className="preview-order"><span>Seasonal bowl</span><b>$12.00</b></div>}
        {visual === 'chat' && <div className="chat-bubbles"><span /><span /><span /></div>}
        {visual === 'monitor' && <div className="machine-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div>}
      </div>
    </div>
  )
}

function Projects() {
  return (
    <section className="content-section page-shell projects-section" id="projects">
      <Reveal><SectionHeading eyebrow="Selected work" title="Ideas made tangible." description="A few projects exploring useful experiences across web and mobile." /></Reveal>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.number} delay={index * 0.08}>
            <GlassCard className="project-card">
              <ProjectPreview visual={project.visual} />
              <div className="project-info">
                <div className="project-meta"><span><Layers3 size={13} /> {project.type}</span><span>{project.number}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="project-links">
                  {project.githubUrl ? (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer"><Code2 size={15} /> GitHub <ArrowUpRight size={13} /></a>
                  ) : <span className="project-link-placeholder"><Code2 size={15} /> GitHub URL not configured</span>}
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Live demo <ArrowUpRight size={13} /></a>
                  ) : <span className="project-link-placeholder"><ExternalLink size={14} /> Demo not configured</span>}
                </div>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Projects
