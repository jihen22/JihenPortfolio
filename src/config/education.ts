
// education 
export type EducationItemType = {
    school: string
    major: string
    image?: string
    logo: string
    start: string
    end: string
  }
  
  
  
  export const educationList: Array<EducationItemType> = [
    {
      school: 'TEK-UP University',
      major: 'Engineering Degree in Computer Science, Data and Artificial Intelligence track (fourth year, in progress)',
      logo: 'college',
      start: 'Sep 2026',
      end: 'Present'
    },
    {
      school: 'ISIMM, Université de Monastir',
      major: 'Professional Master\'s in Software Engineering (thesis: AI-based solution for organizational culture alignment)',
      image: '/images/images2/education/isimmlogo.png',
      logo: 'college',
      start: 'Sep 2023',
      end: 'Oct 2025'
    },
    {
      school: 'ISIMM, Université de Monastir',
      major: 'Bachelor\'s in Software Engineering',
      image: '/images/images2/education/isimmlogo.png',
      logo: 'college',
      start: 'Sep 2020',
      end: 'Jul 2023'
    },
    {
      school: 'Universidad de Alcalá (UAH), Spain',
      major: 'Erasmus+ Summer School in Information Technologies: cybersecurity, big data and data integration (Docker, PySpark)',
      image: '/images/images2/education/uah.jpg',
      logo: 'college',
      start: 'Jul 2022',
      end: 'Jul 2022'
    }
  ]
