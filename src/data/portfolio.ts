export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

type SkillGroup = {
  name: string
  icon: 'PanelsTopLeft' | 'Server' | 'Database' | 'Wrench'
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    name: 'Frontend',
    icon: 'PanelsTopLeft',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'React Native', 'Tailwind CSS', 'Material UI'],
  },
  {
    name: 'Backend',
    icon: 'Server',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'RBAC'],
  },
  {
    name: 'Database',
    icon: 'Database',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    name: 'Tools',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'Bitbucket', 'Postman', 'Docker Basics', 'Vite'],
  },
]

export type ProjectVisual = 'restaurant' | 'chat' | 'monitor'

type Project = {
  number: string
  title: string
  type: string
  description: string
  technologies: string[]
  visual: ProjectVisual
  githubUrl: string
  liveUrl: string
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'Restaurant Automation System',
    type: 'Web application',
    description:
      'A restaurant workflow platform for QR-based table ordering, order management, and kitchen operations. Razorpay payment integration is planned / in development.',
    technologies: ['MERN Stack', 'QR Ordering', 'Order Management', 'Razorpay (planned)'],
    visual: 'restaurant',
    githubUrl: 'https://github.com/shyamujeeyadav123',
    liveUrl: '',
  },
  {
    number: '02',
    title: 'Real-Time Chat Application',
    type: 'Mobile application',
    description:
      'A mobile chat application built with React Native and Expo, backed by a Node.js API, MongoDB, JWT authentication, and real-time messaging.',
    technologies: ['React Native', 'Expo', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    visual: 'chat',
    githubUrl: 'https://github.com/shyamujeeyadav123/chatApp',
    liveUrl: '',
  },
  {
    number: '03',
    title: 'Industrial Machine Monitoring Platform',
    type: 'Web application',
    description:
      'A monitoring dashboard for industrial equipment with alert and maintenance management, supported by authenticated, role-aware APIs.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'JWT / RBAC'],
    visual: 'monitor',
    githubUrl: 'https://github.com/shyamujeeyadav123',
    liveUrl: '',
  },
]

export const education = {
  degree: 'B.Tech',
  branch: 'Computer Science and Engineering',
  batch: '2022 – 2026',
}
