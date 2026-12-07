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
    title: 'Programming',
    items: ['Python · developing'],
    note: 'Confirm additional languages and current proficiency before publishing.',
  },
  {
    title: 'Development',
    items: ['HTML & CSS · to confirm', 'JavaScript · to confirm', 'React · portfolio build'],
    note: 'Distinguish technologies used in this portfolio from broader professional proficiency.',
  },
  {
    title: 'Tools & Practices',
    items: ['Git & GitHub · to confirm', 'VS Code', 'Software project development'],
    note: 'Update these labels based on practical evidence.',
  },
  {
    title: 'Areas of Interest',
    items: ['AI-native applications', 'Workflow automation', 'Software systems design'],
    note: 'These are development interests, not claims of specialist expertise.',
  },
]

export const experience = [
  {
    period: 'Professional experience',
    title: 'Executive Assistance & Due Diligence Support',
    organization: 'Homeland Group',
    description:
      'Supported executive and due diligence activities. Add dates, responsibilities and measurable contributions after verification.',
  },
]

export const education = {
  qualification: 'Software Engineering',
  institution: 'Enugu Open University',
  note: 'Add the correct campus, dates and award details before publication.',
}
