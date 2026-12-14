import { ArrowUpRight } from 'lucide-react'
import { personal } from '../../data/personal'

function GitHubMark({ size }: { size: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.3-1.24-1.64-1.24-1.64-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.77 2.68 4.17 1.9.1-.73.39-1.23.7-1.51-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.21 1.15-2.99-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.7 10.7 0 0 1 5.56 0c2.13-1.44 3.06-1.14 3.06-1.14.61 1.54.23 2.68.12 2.96.72.78 1.15 1.77 1.15 2.99 0 4.28-2.6 5.22-5.08 5.5.4.35.75 1.03.75 2.08v3.14c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

function LinkedInMark({ size }: { size: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function SocialLinks({ compact = false }: { compact?: boolean }) {
  const links = [
    { label: 'GitHub', href: personal.githubUrl, Icon: GitHubMark },
    { label: 'LinkedIn', href: personal.linkedinUrl, Icon: LinkedInMark },
  ]

  return (
    <div className={`social-links${compact ? ' social-links--compact' : ''}`}>
      {links.map(({ label, href, Icon }) =>
        href ? (
          <a href={href} key={label} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <Icon size={17} />
            {!compact && <span>{label}</span>}
            {!compact && <ArrowUpRight size={13} className="social-arrow" />}
          </a>
        ) : (
          <span className="social-link-placeholder" key={label} aria-label={`${label} URL not configured`}>
            <Icon size={17} />
            {!compact && <span>{label}</span>}
          </span>
        ),
      )}
    </div>
  )
}

export default SocialLinks
