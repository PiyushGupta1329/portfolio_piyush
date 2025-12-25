import { motion, AnimatePresence } from 'framer-motion'

const CertificateModal = ({ cert, onClose }) => {
  if (!cert) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative bg-white dark:bg-gray-900 rounded-lg max-w-5xl w-full p-4"
          initial={{ scale: 0.85 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.85 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={cert.image}
            alt={cert.title}
            className="w-full max-h-[80vh] object-contain select-none pointer-events-none"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />

          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-black/70 text-white px-3 py-1 rounded"
          >
            ✕
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default CertificateModal
