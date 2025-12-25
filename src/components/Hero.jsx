import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'
import { Suspense } from 'react'

const FloatingGeometry = () => {
  return (
    <Sphere args={[1, 100, 200]} scale={2}>
      <meshStandardMaterial
        color="#3b82f6"
        transparent
        opacity={0.6}
        wireframe
      />
    </Sphere>
  )
}

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center section-padding pt-24">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 flex justify-center"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary-500 dark:border-primary-400 shadow-2xl relative z-10">
                <img
                  src="/images/profile/Profile_me.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover object-center"
                  style={{ objectPosition: 'center 20%' }}
                  onError={(e) => {
                    // Try different common profile image names
                    const imageNames = ['profile.jpg', 'profile.png', 'Profile_me.png', 'me.jpg', 'avatar.jpg']
                    const currentSrc = e.target.src
                    
                    for (const name of imageNames) {
                      const newSrc = `/images/profile/${name}`
                      if (!currentSrc.includes(name)) {
                        e.target.src = newSrc
                        return
                      }
                    }
                    
                    // If no image found, show placeholder
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320' viewBox='0 0 320 320'%3E%3Crect width='320' height='320' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%236b7280'%3EAdd your photo%3C/text%3E%3C/svg%3E"
                  }}
                />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-cyan-500 rounded-full blur-lg opacity-30 animate-pulse -z-10"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6"
            >
              Hi, I'm{' '}
              <span className="text-primary-600 dark:text-primary-400">Piyush Gupta</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
            >
             I am a Computer Science Engineering undergraduate who enjoys solving real-world problems by turning ideas into practical systems.
             I approach development through vibe coding, which combines clear thinking, quick iteration, and clean design to build user-focused applications.
             With hands-on experience in backend development. I aim to create solutions that are functional, scalable, secure, and meaningful. 
             I thrive in settings where learning, ownership, and problem-solving come together to make a real impact.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-center"
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-center"
              >
                Get In Touch
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
