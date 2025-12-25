
import { motion } from 'framer-motion'
import { useState } from 'react'
import CertificateModal from './CertificateModal'

const Certificates = () => {
  const [showAll, setShowAll] = useState(false)
  const [selectedCert, setSelectedCert] = useState(null)

  const allCertificates = [
    { title: 'Smart India Hackathon (SIH)', issuer: 'Government of India', date: '2024', image: '/images/certificates/SIH.png' },
    { title: 'YESIST Prelims', issuer: 'IEEE Foundation', date: '2025', image: '/images/certificates/YESIST_prelims.png' },
    { title: 'AWS Cloud Operations', issuer: 'Amazon Web Services', date: '2025', image: '/images/certificates/AWS_CLoud_operations.png' },
    { title: 'YESIST Finale', issuer: 'IEEE Foundation', date: '2025', image: '/images/certificates/Yesist_finale.png' },
    { title: 'AceHack Competition', issuer: 'AceHack', date: '2024', image: '/images/certificates/AceHack.png' },
    { title: 'Build With India', issuer: 'Build With India', date: '2024', image: '/images/certificates/BuildWithIndia.png' },
    { title: 'Google Cloud Study JAM', issuer: 'Google Cloud', date: '2023', image: '/images/certificates/GoogleCloud_JAm.png' },
    { title: 'GD Talkathon', issuer: 'CGC, Landran', date: '2023', image: '/images/certificates/GD_talkathon.png' },
    { title: 'Marpu Foundation', issuer: 'Marpu Foundation', date: '2024', image: '/images/certificates/Marpu.png' },
    { title: 'Java Programming', issuer: 'SoloLearn', date: '2024', image: '/images/certificates/Java_sololearn.png' },
    { title: 'Python Programming', issuer: 'SoloLearn', date: '2024', image: '/images/certificates/Python_sololearn.png' },
    { title: 'HTML Fundamentals', issuer: 'SoloLearn', date: '2024', image: '/images/certificates/sololearn_html.jpg' },
    { title: 'Prompt Engineering', issuer: 'SoloLearn', date: '2025', image: '/images/certificates/Prompt_sololearn.png' },
    { title: 'Vibe Coding', issuer: 'SoloLearn', date: '2025', image: '/images/certificates/Vibe_Sololearn.png' }
  ]

  // ✅ ONLY 3 BY DEFAULT
  const displayedCertificates = showAll
    ? allCertificates
    : allCertificates.slice(0, 3)

  return (
    <section id="certificates" className="section-padding bg-white dark:bg-gray-800">
      <div className="container-max">

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCertificates.map(cert => (
            <motion.div
              key={cert.title}
              layout
              whileHover={{ y: -5, scale: 1.02 }}
              onClick={() => setSelectedCert(cert)}
              className="card cursor-pointer overflow-hidden"
            >
              <div
                className="relative h-40 -mt-6 -mx-6 mb-4"
                onContextMenu={(e) => e.preventDefault()}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                />
              </div>

              <h3 className="text-lg font-semibold">{cert.title}</h3>
              <p className="text-sm text-indigo-400/90">{cert.issuer}</p>
              <p className="text-xs text-gray-500">Issued: {cert.date}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* VIEW ALL BUTTON */}
        <div className="text-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn-primary"
          >
            {showAll ? 'Show Less' : 'View All Certificates'}
          </button>
        </div>
      </div>

      {/* MODAL */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  )
}

export default Certificates
