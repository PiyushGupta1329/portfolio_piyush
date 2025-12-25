// import { motion } from 'framer-motion'

// const Skills = () => {
//   const skills = [
//     'Html', 'CSS', 'Java', 'SpringBoot', 'Maven', 'Hibernate', 'Sql', 'HQL', 'JDBC',
//     'Vibe Coding', 'Prompt Engineering', 'Leadership', 'Public Speaking',
//     'Project Management', 'AWS', 'Python'
//   ]

//   // Duplicate skills for seamless marquee effect
//   const duplicatedSkills = [...skills, ...skills]

//   const borderColors = [
//     'border-b-blue-500 border-r-red-400',
//     'border-b-green-500 border-r-yellow-500',
//     'border-b-purple-500 border-r-pink-500',
//     'border-b-indigo-500 border-r-teal-500',
//     'border-b-orange-500 border-r-cyan-500',
//     'border-b-red-500 border-r-blue-500',
//     'border-b-yellow-500 border-r-green-500',
//     'border-b-pink-500 border-r-purple-500',
//     'border-b-teal-500 border-r-indigo-500',
//     'border-b-cyan-500 border-r-orange-500',
//     'border-b-gray-500 border-r-black',
//     'border-b-lime-500 border-r-rose-500',
//     'border-b-emerald-500 border-r-violet-500',
//     'border-b-sky-500 border-r-amber-500',
//     'border-b-slate-500 border-r-stone-500',
//     'border-b-zinc-500 border-r-neutral-500'
//   ]

//   return (
//     <section id="skills" className="section-padding bg-white dark:bg-gray-900">
//       <div className="container-max">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
//             Skills & Technologies
//           </h2>
//           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//             A comprehensive toolkit for building modern, scalable applications
//           </p>
//         </motion.div>

//         <div className="overflow-hidden py-8">
//           <motion.div
//             className="flex items-center gap-6"
//             animate={{ x: [0, -120 * skills.length] }}
//             transition={{
//               x: {
//                 repeat: Infinity,
//                 repeatType: "loop",
//                 duration: 25,
//                 ease: "linear",
//               },
//             }}
//             style={{ width: `${duplicatedSkills.length * 140}px` }}
//           >
//             {duplicatedSkills.map((skill, index) => (
//               <motion.div
//                 key={`${skill}-${index}`}
//                 whileHover={{ scale: 1.05 }}
//                 className={`flex-shrink-0 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-medium border-b-2 border-r-2 ${borderColors[index % borderColors.length]} shadow-lg cursor-default`}
//                 style={{
//                   boxShadow: `2px 2px 0px 0px ${borderColors[index % borderColors.length].split(' ')[1].replace('border-r-', '').replace('-500', '')}`,
//                 }}
//               >
//                 {skill}
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Skills

import { motion } from "framer-motion"

const skillsRow1 = [
  "HTML", "CSS", "Java", "Spring Boot",
  "Maven", "Hibernate", "SQL", "HQL"
]

const skillsRow2 = [
  "JDBC", "Vibe Coding", "Prompt Engineering",
  "Leadership", "Public Speaking",
  "Project Management", "AWS", "Python"
]

const borderColors = [
  "border-b-blue-500 border-r-red-500",
  "border-b-green-500 border-r-yellow-500",
  "border-b-purple-500 border-r-pink-500",
  "border-b-indigo-500 border-r-teal-500",
  "border-b-orange-500 border-r-cyan-500",
  "border-b-rose-500 border-r-lime-500"
]

const SkillBadge = ({ text, index }) => (
  <div
    className={`
      mx-4 px-4 py-2 text-sm font-medium whitespace-nowrap
      bg-white dark:bg-gray-800
      text-gray-900 dark:text-white
      border-b-2 border-r-2
      ${borderColors[index % borderColors.length]}
      shadow-sm select-none rounded-xl
    `}
  >
    {text}
  </div>
)

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-max">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
            Skills
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Technologies and strengths I work with
          </p>
        </div>

        {/* Marquee Container */}
        <div className="rounded-3xl bg-neutral-900/50 border border-white/10 backdrop-blur-sm overflow-hidden py-10 flex flex-col gap-8">

          {/* Row 1 */}
          <motion.div
            className="flex whitespace-nowrap w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          >
            {[...skillsRow1, ...skillsRow1].map((skill, i) => (
              <SkillBadge key={`r1-${i}`} text={skill} index={i} />
            ))}
          </motion.div>

          {/* Row 2 */}
          <motion.div
            className="flex whitespace-nowrap w-max"
            animate={{ x: ["-50%", "0%"] }}
            transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
          >
            {[...skillsRow2, ...skillsRow2].map((skill, i) => (
              <SkillBadge key={`r2-${i}`} text={skill} index={i + 4} />
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default Skills

