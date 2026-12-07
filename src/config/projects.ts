// projects
export const projectHeadLine = "Featured Projects"
export const projectIntro = "Cloud, DevOps and AI projects I've built, from internship platforms to ML pipelines. The code for each one is on GitHub."
export type ProjectItemType = {
    name: string
    description: string
    link: { href: string, label: string }
    date?: string
    logo?: string,
    category?: string[],
    tags?: string[],
    image?: string,
    techStack?: string[],
    gitStars?: number,
    gitForks?: number
  }
  
  // projects
  export const projects: Array<ProjectItemType> = [
    {
      name: 'AiLine Pro',
      description:
        'AI platform that analyzes organizational culture using NLP and machine learning, with real-time dashboards and a microservices architecture deployed on Azure.',
      link: { href: 'https://github.com/jihen22/AilinePlateform', label: 'View on GitHub' },
      category: ['AI/ML', 'Cloud'],
      techStack: ['Angular', 'Spring Boot', 'PostgreSQL', 'Azure', 'Docker', 'Elasticsearch', 'NLP', 'ML'],
      tags: ['AI', 'Microservices', 'Azure', 'NLP']
    },
    {
      name: 'Internship Management Platform',
      description:
        'Web platform for managing internships and final-year projects (PFE), with AI features: CV and offer matching, risk indicators, report similarity and anomaly detection.',
      link: { href: 'https://github.com/jihen22/internship-management-platform', label: 'View on GitHub' },
      category: ['Web', 'AI'],
      techStack: ['Python', 'Django', 'Bootstrap', 'AI'],
      tags: ['Django', 'Matching', 'Anomaly Detection']
    },
    {
      name: 'PriceWatch ML',
      description:
        'Machine learning project for tracking and predicting prices: price drift detection and buy alerts, served through a FastAPI service and a Streamlit dashboard.',
      link: { href: 'https://github.com/jihen22/pricewatch-ml', label: 'View on GitHub' },
      category: ['ML', 'Data'],
      techStack: ['Python', 'Machine Learning', 'FastAPI', 'Streamlit'],
      tags: ['ML', 'Forecasting', 'Python']
    },
    {
      name: 'Automated Monetary Management DevOps Pipeline',
      description:
        'End-to-end Jenkins CI/CD pipeline with automated tests at every stage for an enterprise Java application.',
      link: { href: 'https://github.com/jihen22/Automated-MonetaryManagement-DevOps-Pipeline', label: 'View on GitHub' },
      category: ['DevOps', 'CI/CD'],
      techStack: ['Java', 'Jenkins', 'CI/CD', 'Automated Testing'],
      tags: ['DevOps', 'Jenkins', 'Automation']
    },
    {
      name: 'Laravel CRUD Generator',
      description:
        'Automation tool built during my Enterprise eSolutions internship that generates CRUD operations and admin pages from a database schema, cutting database setup time by 60%.',
      link: { href: 'https://github.com/jihen22/CRUDGenerator', label: 'View on GitHub' },
      category: ['Tool', 'Backend'],
      techStack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
      tags: ['Automation', 'Laravel', 'PHP']
    },
    {
      name: 'Employee Manager',
      description:
        'Employee management system with an Angular frontend and a Spring Boot backend, built during my internship at CPG.',
      link: { href: 'https://github.com/jihen22/employeemanagerFront', label: 'View on GitHub' },
      category: ['Full-Stack'],
      techStack: ['Angular', 'TypeScript', 'Spring Boot', 'MySQL'],
      tags: ['Full-Stack', 'Angular', 'Spring Boot']
    },
    {
      name: 'Portfolio',
      description:
        'This website, with an AI chatbot and smooth animations. Live at jihenportfolio.netlify.app.',
      link: { href: 'https://github.com/jihen22/JihenPortfolio', label: 'View on GitHub' },
      category: ['Web'],
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      tags: ['Portfolio', 'Next.js']
    }
  ]

  export const githubProjects: Array<ProjectItemType> = []
