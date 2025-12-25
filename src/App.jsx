import { motion } from 'framer-motion'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Navigation from './components/Navigation'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-900">
        <Navigation />
        <main>
          <Hero />
          <Skills />
          <Projects />
          <Achievements />
          <Certificates />
          <Contact />
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
