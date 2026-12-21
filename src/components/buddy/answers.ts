// What Jiji (the site's helper bot) knows about Jihen. Keyword matching, no external AI calls.

export type QuickReply = { label: string; ask: string }

export const QUICK_REPLIES: QuickReply[] = [
  { label: '👋 Who is Jihen?', ask: 'who is jihen' },
  { label: '🚀 Projects', ask: 'projects' },
  { label: '🛠️ Skills', ask: 'skills' },
  { label: '💼 Experience', ask: 'experience' },
  { label: '🏅 Certifications', ask: 'certifications' },
  { label: '🎓 Education', ask: 'education' },
  { label: '✉️ Contact', ask: 'contact' },
  { label: '🎲 Fun fact', ask: 'fun fact' },
]

export const GREETING =
  "Hi there! I'm Jiji 🤖💗, Jihen's tiny helper bot. Ask me about her work, tap a bubble below, or open the Games tab if you want a little break!"

const ANSWERS: Array<{ keys: string[]; text: string }> = [
  {
    // kept narrow on purpose: "tell me about her projects" should reach the projects answer
    keys: ['who', 'introduce', 'yourself'],
    text: "Jihen Messaoud is a software engineer based in Tunis 🇹🇳. She holds a Master's in Software Engineering from ISIMM (Université de Monastir) and is now a fourth-year engineering student in Data & AI at TEK-UP. She builds and deploys cloud-native apps, sets up CI/CD pipelines, and works on NLP and machine learning projects.",
  },
  {
    keys: ['project', 'built', 'portfolio', 'work on'],
    text: "Her favourites 🚀\n• AiLine Pro: NLP + ML platform for organizational culture, microservices on Azure\n• Internship Management Platform: Django, with CV/offer matching and anomaly detection\n• PriceWatch ML: price tracking and prediction with FastAPI + Streamlit\n• A Jenkins CI/CD pipeline with automated tests for a Java app\nScroll up to the Projects section for links!",
  },
  {
    keys: ['skill', 'stack', 'tech', 'tool', 'language'],
    text: "Her toolbox 🧰\n☁️ Azure, AWS, Docker, Kubernetes, Jenkins, Azure DevOps\n📈 Elasticsearch, Prometheus, Grafana\n🧩 Spring Boot, Django, Laravel, Angular, React\n🧠 Python, TensorFlow, PySpark, NLP, ML\nShe also speaks Arabic, French and English, plus some German and Spanish.",
  },
  {
    keys: ['experience', 'intern', 'job', 'ailine', 'career'],
    text: "💼 AiLine (2025): CI/CD with Azure DevOps, Dockerized microservices on Azure, Elasticsearch monitoring, and the AiLine Pro AI platform.\n💼 Enterprise eSolutions (2023): a Laravel CRUD generator that cut database setup time by 60% for 8 developers.\n💼 CPG (2022): an employee management system that saved 15+ hours of manual work a month.",
  },
  {
    keys: ['certif', 'badge', 'aws', 'azure', 'pcap', 'kubernetes'],
    text: "🏅 PCAP (Python Institute), Professional Cloud Architect (CloudSkills Institute), Docker & Kubernetes Engineer (KodeKloud), AWS Academy Cloud Foundations, Azure AI Fundamentals (AI-900) and Certified AI Solutions Developer (OpenAI Academy).",
  },
  {
    keys: ['education', 'study', 'school', 'degree', 'master', 'university'],
    text: "🎓 Engineering degree in Data & AI at TEK-UP (4th year, in progress)\n🎓 Professional Master's (2025) and Bachelor's (2023) in Software Engineering at ISIMM\n✈️ Erasmus+ summer school at Universidad de Alcalá, Spain (cybersecurity, big data, Docker, PySpark)",
  },
  {
    keys: ['contact', 'email', 'hire', 'reach', 'linkedin', 'mail'],
    text: "✉️ jihenmessaoud992@gmail.com\n💼 linkedin.com/in/jihenme\n🐙 github.com/jihen22\nShe's open to opportunities that mix reliable infrastructure with data and AI!",
  },
  {
    keys: ['fun', 'fact', 'hobby', 'random'],
    text: '',
  },
  {
    keys: ['game', 'play', 'bored'],
    text: "Yay! 🎮 Tap the Games tab up top. My favourite is Bug Smash: squash the bugs, but don't squash the features!",
  },
  {
    keys: ['hello', 'hey', 'hi ', 'salut', 'bonjour', 'marhba'],
    text: "Hello hello! 👋 What would you like to know about Jihen?",
  },
]

const FUN_FACTS = [
  'Fun fact 🎲: Jihen did an Erasmus+ summer school in Spain, playing with Docker and PySpark between tapas breaks.',
  "Fun fact 🎲: her Laravel CRUD generator saved a whole team of 8 developers from writing the same boilerplate over and over.",
  'Fun fact 🎲: she speaks 5 languages, from native Arabic to some German and Spanish.',
  "Fun fact 🎲: she took part in Night of Code 2024, a coding challenge supporting the Race for Water initiative.",
]

export function answerFor(message: string): string {
  const text = ` ${message.toLowerCase()} `
  for (const entry of ANSWERS) {
    if (entry.keys.some((k) => text.includes(k))) {
      if (entry.keys.includes('fun')) return FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)]
      return entry.text
    }
  }
  return "Hmm, I'm a tiny bot so I don't know that one yet 🙈 Try asking about her projects, skills, experience, certifications or how to contact her!"
}
