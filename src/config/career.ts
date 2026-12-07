
// career
export type CareerItemType = {
    company: string
    title: string
    image?: string
    logo: string
    start: string
    end: string
    description?: string[]
    techStack?: string[]
  }
  
  
  
  export const careerList: Array<CareerItemType> = [
    {
      company: 'AiLine',
      title: 'AI Developer, Full-Stack (Internship)',
      image: '/images/images2/companies/ailinelogo.png',
      logo: 'briefcase',
      start: 'Jan 2025',
      end: 'Aug 2025',
      description: [
        'Set up CI/CD pipelines with Azure DevOps to build, test and deploy the platform\'s services',
        'Containerized the microservices with Docker and deployed them on cloud-native Azure infrastructure',
        'Implemented Elasticsearch monitoring so the team could detect and diagnose issues early',
        'Developed AiLine Pro, an AI platform analyzing organizational values with NLP and machine learning',
        'Built real-time executive dashboards and designed the microservices architecture (DDD) over 5 Scrum sprints'
      ],
      techStack: ['Azure', 'Azure DevOps', 'Docker', 'Elasticsearch', 'Spring Boot', 'Angular', 'PostgreSQL', 'NLP', 'ML']
    },
    {
      company: 'Enterprise eSolutions',
      title: 'Web Developer (Internship)',
      image: '/images/images2/companies/esolutions logo.png',
      logo: 'briefcase',
      start: 'Feb 2023',
      end: 'Jul 2023',
      description: [
        'Built an automation tool (Laravel CRUD generator) that cut database setup time by 60%',
        'Removed repetitive coding work for 8 developers and documented the tool for handover'
      ],
      techStack: ['Laravel', 'PHP', 'MySQL', 'Git']
    },
    {
      company: 'Compagnie des Phosphates de Gafsa (CPG)',
      title: 'Full-Stack Developer (Internship)',
      image: '/images/images2/companies/cpg logo.png',
      logo: 'briefcase',
      start: 'Jun 2022',
      end: 'Sep 2022',
      description: [
        'Built an employee management system that saved over 15 hours of manual work a month'
      ],
      techStack: ['Spring Boot', 'Angular', 'MySQL']
    },
    {
      company: 'Microsoft Tech Club - ISIM Monastir',
      title: 'General Secretary',
      image: '/images/images2/companies/mtctechclubisimm.png',
      logo: 'briefcase',
      start: 'Oct 2021',
      end: 'May 2022',
      description: [
        'Coordinated technical events and handled the club\'s administration and meeting notes'
      ],
      techStack: []
    }
  ]
