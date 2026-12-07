export * from './projects'
export * from './friends'
export * from './changelog'
export * from './education'
export * from './career'
export * from './activity'
export * from './certifications'
export * from './languages'
export * from './linkedinArticles'
export * from './contact'


// personal info
export const name = 'Jihen Messaoud'
export const headline = 'Software Engineer | Cloud & DevOps | Data & AI'
export const introduction = "Software engineer with a Master's in Software Engineering (ISIMM, Université de Monastir), now a fourth-year engineering student in Data and Artificial Intelligence at TEK-UP. I build and deploy cloud-native applications, set up CI/CD pipelines, and work on NLP and machine learning projects."
export const email = 'jihenmessaoud992@gmail.com'
export const githubUsername = 'jihen22'

// about page
export const aboutMeHeadline = "I'm Jihen Messaoud, a software engineer working on Cloud, DevOps, Data and AI, based in Tunis, Tunisia."
export const aboutParagraphs = [
  "I hold a Professional Master's (2025) and a Bachelor's (2023) in Software Engineering from ISIMM, Université de Monastir. My master's thesis was an AI-based solution for organizational culture alignment. I'm now a fourth-year engineering student in Data and Artificial Intelligence at TEK-UP.",
  "At AiLine I set up CI/CD pipelines with Azure DevOps, containerized microservices with Docker and deployed them on Azure, and added Elasticsearch monitoring so the team could detect and diagnose issues early. I also built AiLine Pro, an AI platform that analyzes organizational culture with NLP and machine learning.",
  "I like automating repetitive work and documenting what I build. I use AI tools in my workflow and check what they produce. Right now I'm learning advanced Kubernetes and Azure cloud architecture.",
  "I'm looking for a role that combines reliable, secure infrastructure with data and AI. I speak Arabic (native), English and French (bilingual), with some German and Spanish."
]


// blog
export const blogHeadLine = "Notes on Cloud, DevOps, Data & AI"
export const blogIntro = "Notes on cloud infrastructure, CI/CD, monitoring, and machine learning projects."


// social links
export type SocialLinkType = {
  name: string,
  ariaLabel?: string,
  icon: string,
  href: string,
  external?: boolean
}

export const socialLinks: Array<SocialLinkType> = [
  {
    name: 'Github',
    icon: 'github',
    href: 'https://github.com/jihen22',
    external: true
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://www.linkedin.com/in/jihenme',
    external: true
  },
  {
    name: 'Email',
    icon: 'mail',
    href: 'mailto:jihenmessaoud992@gmail.com',
    external: true
  }
]

// https://simpleicons.org/
export const techIcons = [
  // Cloud & DevOps
  "microsoftazure",
  "amazonaws",
  "docker",
  "kubernetes",
  "jenkins",
  "azuredevops",
  "git",
  "github",
  "gitlab",
  // Monitoring
  "elasticsearch",
  "prometheus",
  "grafana",
  // Backend & Databases
  "springboot",
  "laravel",
  "nodedotjs",
  "django",
  "postgresql",
  "mysql",
  "mongodb",
  // Frontend
  "angular",
  "react",
  "typescript",
  "bootstrap",
  // Data & AI
  "python",
  "tensorflow",
  "apachespark",
  "tableau",
  // Languages
  "openjdk",
  "javascript",
  "php",
];

// skills, grouped like the GitHub profile README
export type SkillGroupType = {
  title: string
  icon: 'cloud' | 'activity' | 'server' | 'layout' | 'brain' | 'code'
  items: string[]
}

export const skillGroups: Array<SkillGroupType> = [
  { title: 'Cloud & DevOps', icon: 'cloud', items: ['Azure', 'AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Azure DevOps', 'Git', 'GitHub / GitLab'] },
  { title: 'Monitoring', icon: 'activity', items: ['Elasticsearch', 'Prometheus', 'Grafana'] },
  { title: 'Backend & Databases', icon: 'server', items: ['Spring Boot', 'Django', 'Laravel', 'Node.js', 'PostgreSQL', 'MySQL', 'MongoDB'] },
  { title: 'Frontend', icon: 'layout', items: ['Angular', 'React', 'TypeScript', 'Bootstrap', 'Tailwind CSS'] },
  { title: 'Data & AI', icon: 'brain', items: ['Python', 'NLP', 'Machine Learning', 'TensorFlow', 'PySpark', 'Tableau'] },
  { title: 'Languages & Practices', icon: 'code', items: ['Java', 'Python', 'JavaScript', 'PHP', 'SQL', 'REST APIs', 'Microservices', 'Agile / Scrum', 'TDD'] },
]

// headline numbers shown under the hero
export const heroStats = [
  { value: '3', label: 'Internships' },
  { value: '6', label: 'Certifications' },
  { value: '60%', label: 'Faster DB setup (CRUD generator)' },
  { value: '15h+', label: 'Manual work saved / month' },
]
