'use client'

import { useState, useEffect, useRef } from 'react'
import { X, Send, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  text: string
  sender: 'user' | 'jihen'
  timestamp: Date
}

const CV_DATA = {
  name: 'Jihen Messaoud',
  title: 'Software Engineer (Cloud & DevOps, Data & AI)',
  location: 'Tunis, Tunisia',
  email: 'jihenmessaoud992@gmail.com',
  linkedin: 'linkedin.com/in/jihenme',
  github: 'github.com/jihen22',
  skills: ['Azure', 'AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Azure DevOps', 'Elasticsearch', 'Prometheus', 'Grafana', 'Python', 'TensorFlow', 'PySpark', 'Spring Boot', 'Django', 'Angular'],
  languages: ['Arabic (native)', 'English (bilingual)', 'French (bilingual)', 'German (A2)', 'Spanish (basic)'],
  thesis: 'an AI-based solution for organizational culture alignment',
}

const GREETING_MESSAGES = [
  `Hi, thanks for stopping by! 👋 I'm Jihen. Ask me about my experience, projects, skills, certifications, education or how to reach me.`,
]

const BOT_RESPONSES: Record<string, string> = {
  'who are you': `I'm ${CV_DATA.name}, a ${CV_DATA.title} based in ${CV_DATA.location}. I have a Master's in Software Engineering from ISIMM (Université de Monastir) and I'm now a fourth-year engineering student in Data and Artificial Intelligence at TEK-UP. I build and deploy cloud-native applications, set up CI/CD pipelines, and work on NLP and machine learning projects.`,

  'what do you do': `I'm studying Data and AI engineering at TEK-UP. Before that I was an AI developer intern at AiLine (Jan to Aug 2025), where I set up Azure DevOps CI/CD pipelines, containerized microservices with Docker, deployed them on Azure, and added Elasticsearch monitoring. Right now I'm learning advanced Kubernetes and Azure cloud architecture.`,

  'skills': `My main tools: ${CV_DATA.skills.join(', ')}. I also write Java, PHP, JavaScript/TypeScript and SQL, and work with PostgreSQL, MySQL and MongoDB. On the practice side: REST APIs, microservices, Agile/Scrum and TDD.`,

  'experience': `At AiLine (2025) I set up CI/CD with Azure DevOps, deployed Dockerized microservices on Azure, added Elasticsearch monitoring, and built AiLine Pro, an NLP and ML platform for organizational culture. At Enterprise eSolutions (2023) I built a Laravel CRUD generator that cut database setup time by 60% for 8 developers. At CPG (2022) I built an employee management system with Spring Boot and Angular that saved over 15 hours of manual work a month.`,

  'education': `I'm in my fourth year of an engineering degree in Data and Artificial Intelligence at TEK-UP. I hold a Professional Master's (2025) and a Bachelor's (2023) in Software Engineering from ISIMM, Université de Monastir; my master's thesis was ${CV_DATA.thesis}. In 2022 I attended an Erasmus+ summer school at Universidad de Alcalá in Spain on cybersecurity, big data and data integration (Docker, PySpark).`,

  'certif': `My certifications: PCAP (Python Institute), Professional Cloud Architect (CloudSkills Institute), Docker & Kubernetes Engineer (KodeKloud), AWS Academy Cloud Foundations, Azure AI Fundamentals (AI-900) and Certified AI Solutions Developer (OpenAI Academy).`,

  'languages': `I speak ${CV_DATA.languages.join(', ')}.`,

  'contact': `You can email me at ${CV_DATA.email}, message me on LinkedIn (${CV_DATA.linkedin}), or look at my code on GitHub (${CV_DATA.github}).`,

  'projects': `My featured projects: AiLine Pro (NLP and ML culture analytics on Azure microservices), an Internship Management Platform in Django with CV/offer matching and anomaly detection, PriceWatch ML for price tracking and prediction, and a Jenkins CI/CD pipeline for an enterprise Java app. They're all on GitHub at ${CV_DATA.github}.`,

  'location': `I'm based in ${CV_DATA.location}, and I'm open to remote work.`,

  'hello': GREETING_MESSAGES[0],
  'hi': GREETING_MESSAGES[0],
}

function findBestResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()

  for (const [key, response] of Object.entries(BOT_RESPONSES)) {
    if (lowerMessage.includes(key)) {
      return response
    }
  }

  return `That's a great question! I appreciate the curiosity. Ask me about my skills, experience, education, projects, certifications, or how to get in touch. I'm here to chat about anything related to my work and background. What else would you like to know?`
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    // Show greeting on mount with animation delay
    const timer = setTimeout(() => {
      const greeting = GREETING_MESSAGES[Math.floor(Math.random() * GREETING_MESSAGES.length)]
      setMessages([{
        id: '1',
        text: greeting,
        sender: 'jihen',
        timestamp: new Date(),
      }])
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const playMessageSound = () => {
    // Create a simple beep sound using Web Audio API
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.value = 800
      oscillator.type = 'sine'

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.1)
    } catch (e) {
      // Fallback: silent if Web Audio API fails
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    playMessageSound()

    // Simulate realistic typing time (1.5-2 seconds)
    const typingDelay = 1500 + Math.random() * 500
    setTimeout(() => {
      const botResponse = findBestResponse(input)
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'jihen',
        timestamp: new Date(),
      }])
      setIsLoading(false)
      playMessageSound()
    }, typingDelay)
  }

  return (
    <>
      {/* Floating button when closed */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true)
            setIsVisible(true)
          }}
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-brand py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-xl shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/50 sm:bottom-6 sm:right-6"
          aria-label="Open chat with Jihen"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">Ask me anything</span>
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className={cn(
          "fixed inset-x-3 bottom-3 z-50 flex h-[min(560px,calc(100dvh-5.5rem))] flex-col rounded-2xl border border-border bg-card shadow-2xl transition-all duration-300 ease-out sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-96",
          isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-8 pointer-events-none"
        )}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary/10 to-primary/5 rounded-t-2xl">
            <div>
              <h3 className="font-semibold text-foreground">Jihen</h3>
           <p className="text-xs text-muted-foreground">{"Let's chat! 💬"}</p>
            </div>
            <button
              onClick={() => {
                setIsVisible(false)
                setIsOpen(false)
              }}
              className="p-1 hover:bg-muted rounded-md transition-colors hover:rotate-90 duration-300"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
        {messages.map((message, index) => (
          <div
            key={message.id}
            className={cn(
              'flex gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300',
              message.sender === 'user' ? 'justify-end' : 'justify-start'
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div
              className={cn(
                'max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed',
                message.sender === 'user'
                  ? 'bg-primary text-primary-foreground rounded-br-none shadow-md'
                  : 'bg-muted text-foreground rounded-bl-none shadow-sm'
              )}
            >
              {message.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-2 justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="bg-muted text-foreground px-4 py-3 rounded-2xl rounded-bl-none shadow-sm">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2.5 h-2.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2.5 h-2.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-border bg-background/50 rounded-b-2xl">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            className="min-w-0 flex-1 px-4 py-2.5 rounded-full border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent text-base sm:text-sm transition-all duration-200"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-110 active:scale-95"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
        </div>
      )}
    </>
  )
}

