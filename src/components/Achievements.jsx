import { motion } from 'framer-motion'

const Achievements = () => {
  const achievements = [
    {
      title: 'Google Developer Group',
      description: 'Management core team member',
      icon: '/images/icons/GDG.png',
      isImage: true,
      year: '2024'
    },
    {
      title: 'SIH Winner',
      description: 'First place in Smart India Hackathon 2024',
      icon: '/images/icons/SIH_PIC.png',
      isImage: true,
      year: '2024'
    },
    {
      title: 'IEEE Yesist\'12 Prelims Winner',
      description: 'Winner at IEEE Yesist\'12 preliminary competition',
      icon: '/images/icons/ieee.png',
      isImage: true,
      year: '2024'
    },
    {
      title: 'National Science Day Winner',
      description: 'Winner at National Science Day competition',
      icon: '🔬',
      isImage: false,
      year: '2024'
    },
    {
      title: 'Event Organizer',
      description: 'Organizer of Exposition battle with reason competition',
      icon: '🎯',
      isImage: false,
      year: '2024'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="achievements" className="section-padding bg-black">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white-900 mb-4">
            Achievements & Recognition
          </h2>
          <p className="text-lg text-white-900 max-w-2xl mx-auto">
            Milestones that demonstrate commitment to excellence and continuous growth
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="card text-center group"
            >
              <div className="text-4xl mb-4 group-hover:animate-bounce">
                {achievement.isImage ? (
                  <img 
                    src={achievement.icon} 
                    alt={achievement.title}
                    className="w-12 h-12 mx-auto object-contain"
                  />
                ) : (
                  achievement.icon
                )}
              </div>
              
              <h3 className="text-lg font-semibold text-white-900 mb-2">
                {achievement.title}
              </h3>
              
              <p className="text-white-600 text-sm mb-3 leading-relaxed">
                {achievement.description}
              </p>
              
   <span className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white
  bg-gradient-to-r from-indigo-500/30 to-purple-500/30
  border border-indigo-400/40
  shadow-[0_0_14px_rgba(99,102,241,0.45)]">
  {achievement.year}
</span>

            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements
