import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'

const Projects = () => {
  const projects = [
    {
      title: 'Raahi - The Way to Easy Travel',
      description: 'Raahi is an AI-powered, one-stop travel management platform designed to simplify travel planning, booking, and assistance. It generates personalized itineraries using AI/NLP based on user preferences and real-time data, while offering unified booking for hotels, transport, guides, and other travel services. The platform integrates real-time insights through Google Places and Weather APIs to ensure accurate and reliable travel information. Raahi also features a 24/7 AI chatbot for instant user support, an emergency SOS system with live location tracking to enhance traveler safety, and an escrow-based secure payment mechanism to prevent fraud and build trust. Additionally, it includes a review, rating, and guide commission system to maintain service quality and support local travel providers',
      tech: ['React.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'Python', 'Flask', 'FastAPI', 'LangChain', 'Natural Language Processing (NLP)', 'Llama 3', 'PostgreSQL', 'Google Places API', 'Weather API', 'Stripe API', 'Geolocation API'
],
      teamSize: 6,
      link: '#',
      folder: 'raahi',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'UCL - Universal Codebase Summarizer',
      description: 'UCL (Universal Code Language) is an AI-powered codebase summarization and analysis system designed to help developers understand large and complex codebases efficiently. It compiles entire repositories into a structured, machine-readable format that enables faster onboarding, accurate documentation, and intelligent code navigation. UCL supports multi-language parsing and AST-based analysis to preserve code context and relationships, allowing AI tools to reason over projects more effectively. The system prioritizes privacy and security, making it suitable for enterprise and proprietary codebases, and is designed with a scalable architecture that supports freemium, pro, and enterprise usage models',
      tech: ['Python', 'FastAPI', 'Tree-sitter', 'Abstract Syntax Tree (AST)', 'Natural Language Processing (NLP)', 'Large Language Models (LLMs)', 'Structured Code Representation', 'React.js'
],
      teamSize: 3,
      link: 'https://intenzi.dev/UCL/',
      folder: 'ucl',
      gradient: 'from-purple-500 to-pink-500'
    },
        {
      title: 'Manifyy',
      description: 'Manifyy is a web-based therapy and mental wellness platform designed specifically for men, aiming to make professional mental health support more accessible, private, and comfortable. The platform enables users to explore therapy services, book sessions, and connect with mental health professionals through a simple and structured experience. It focuses on confidential interactions, secure data handling, and a stigma-free environment, encouraging men to seek help without hesitation. Manifyy addresses real-world challenges such as societal pressure, reluctance to express emotions, and limited awareness of mental wellness among men, while demonstrating strong product thinking, clean system design, and a user-centric approach.',
      tech: ['React', 'Java', 'Spring Boot', 'Hibernate', 'Maven', 'MySQL'
],
      teamSize: 1,
      link: '#',
      folder: 'manifyy',
      gradient: 'from-purple-500 to-pink-500'
    }
  ]

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Real-world applications showcasing technical expertise and problem-solving
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
