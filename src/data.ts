export type Project = {
  number: string
  name: string
  category: string
  summary: string
  status: string
  problem: string
  solution: string
  technologies: string[]
  contribution: string
  repository: string
  demo: string
  screenshot?: string
  demoLabel?: string
}

export const profile = {
  name: 'Enock Victor',
  headline: 'Software Engineer',
  descriptor: 'Developing towards AI-native full-stack engineering.',
  introduction:
    'I am interested in building practical software solutions, useful business systems and technology-driven experiences. I approach technology from a problem-solving perspective, with a growing focus on full-stack development, intelligent applications and workflow automation.',
  location: 'Nigeria',
  github: 'https://github.com/enockvictor22',
  linkedin: '', // Add your public LinkedIn profile URL.
  email: '', // Add a professional email address before publishing.
}

export const projects: Project[] = [
  {
    number: '01',
    name: 'HITECH SS&P',
    category: 'Business Management System',
    summary:
      'A GSM repair management application concept focused on organizing customer records, device repairs, transactions and administrative workflows.',
    status: 'Implementation details to verify',
    problem:
      'Repair businesses need a reliable way to organize customer information, track devices through repair workflows and maintain clear operational records.',
    solution:
      'A management system designed around customer records, device registration, repair tracking, transactions and role-based administration.',
    technologies: [], // Add only technologies confirmed in the actual codebase.
    contribution:
      'Project scope and implementation contributions need to be documented accurately before publication.',
    repository: '',
    demo: '',
  },
  {
    number: '02',
    name: 'Value System Summit 2026',
    category: 'Event Participation Platform',
    summary:
      'A digital event participation experience designed to collect registrations and generate personalized attendance posters.',
    status: 'MVP; feature status to verify',
    problem:
      'Event teams need a simple digital process for collecting participant details and producing shareable participation materials.',
    solution:
      'A registration workflow with participant information collection, photo upload and personalized poster generation.',
    technologies: [], // Add only technologies confirmed in the actual codebase.
    contribution:
      'Product scope and implementation contributions need to be documented accurately before publication.',
    repository: '',
    demo: 'https://bit.ly/Value_System_Summit_2026',
  },
]

export const skillGroups = [
  {
    title: 'Programming Languages',
    number: '01',
    items: [
      { name: 'Python', status: 'Currently learning' },
      { name: 'TypeScript', status: 'Used in this portfolio' },
    ],
    note: 'Building programming foundations through structured learning and practical development.',
  },
  {
    title: 'Frontend Development',
    number: '02',
    items: [
      { name: 'React', status: 'Used in this portfolio' },
      { name: 'CSS', status: 'Used in this portfolio' },
      { name: 'HTML', status: 'Project foundation' },
    ],
    note: 'Developing responsive interfaces and component-based user experiences.',
  },
  {
    title: 'Backend Development',
    number: '03',
    items: [],
    note: 'Backend technologies and implementation experience are not yet documented in this portfolio.',
  },
  {
    title: 'Databases & Data Management',
    number: '04',
    items: [],
    note: 'Database technologies and practical data-management experience are yet to be verified.',
  },
  {
    title: 'Developer Tools',
    number: '05',
    items: [
      { name: 'Visual Studio Code', status: 'In use' },
      { name: 'Git & GitHub', status: 'In use' },
      { name: 'Node.js & npm', status: 'In use' },
      { name: 'Vite', status: 'In use' },
    ],
    note: 'Tools used in the development, version control and build process of this portfolio.',
  },
  {
    title: 'Engineering Interests',
    number: '06',
    items: [
      { name: 'AI-native applications', status: 'Exploring' },
      { name: 'Workflow automation', status: 'Exploring' },
      { name: 'Secure and resilient systems', status: 'Exploring' },
    ],
    note: 'Areas of interest guiding my continued learning and long-term engineering direction.',
  },
]

export const experience = [
  {
    period: 'Professional experience',
    title: 'Executive Assistance & Due Diligence Support',
    organization: 'Homeland Group',
    description:
      'Provided executive assistance and supported due diligence activities within the organisation.',
  },
]

export const education = {
  qualification: 'Software Engineering',
  institution: 'Enugu Open University',
  note: 'Academic background in software engineering.',
}
