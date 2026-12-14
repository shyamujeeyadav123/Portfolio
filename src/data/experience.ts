export type ExperienceEntry = {
  company: string
  role: string
  dates: string
  location: string
  details: string[]
  duration?: string
  projectName?: string
  projectDescription?: string
  technologies?: string[]
}

export const experience: ExperienceEntry[] = [
  {
    company: 'Uniwaystart Cloud Pvt. Ltd.',
    role: 'React Native Developer',
    dates: 'June 1, 2026 – December 1, 2026',
    duration: '6 months',
    location: 'Bengaluru, Karnataka',
    projectName: 'Lead Generation Platform',
    projectDescription:
      'Worked on a Lead Generation Platform focused on mobile application development and backend integration.',
    technologies: ['React Native', 'TypeScript', 'Node.js', 'MongoDB', 'RBAC', 'Socket.IO'],
    details: [
      'Developed mobile application features using React Native and TypeScript.',
      'Integrated backend APIs using Node.js.',
      'Worked with MongoDB for data management.',
      'Implemented role-based access control (RBAC).',
      'Worked with Socket.IO for real-time communication.',
      'Integrated frontend and backend functionality.',
    ],
  },
  {
    company: 'NexusTech Innovation Pvt. Ltd.',
    role: 'MERN Stack Developer Intern',
    dates: 'February 2026 – May 2026',
    location: 'Bengaluru, Karnataka',
    details: [
      'Developed dashboard interfaces with React.js and TypeScript.',
      'Built REST APIs using Node.js and Express.js, with MongoDB data management.',
      'Worked with JWT authentication and role-based access control.',
      'Contributed to an industrial machine monitoring and predictive maintenance platform.',
    ],
  },
  {
    company: 'Redsky Advanced Solution Pvt. Ltd.',
    role: 'Frontend Developer Intern',
    dates: 'June 2025 – July 2025',
    location: 'Chandigarh',
    details: [
      'Built responsive user interfaces and reusable React components.',
      'Worked on multiple frontend screens and performance improvements.',
    ],
  },
]
