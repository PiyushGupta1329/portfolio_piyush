import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const MediaModal = ({ isOpen, onClose, images, videos, initialIndex = 0, initialType = 'image' }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [mediaType, setMediaType] = useState(initialType)

  useEffect(() => {
    setCurrentIndex(initialIndex)
    setMediaType(initialType)
  }, [initialIndex, initialType])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return
      
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prevMedia()
      if (e.key === 'ArrowRight') nextMedia()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, currentIndex, mediaType])

  const nextMedia = () => {
    if (mediaType === 'image' && images.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }
  }

  const prevMedia = () => {
    if (mediaType === 'image' && images.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="relative max-w-7xl max-h-full w-full h-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Media Type Toggle */}
          <div className="absolute top-4 left-4 z-10 flex gap-2">
            {images.length > 0 && (
              <button
                onClick={() => setMediaType('image')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all backdrop-blur-sm ${
                  mediaType === 'image'
                    ? 'bg-white text-gray-900'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Images ({images.length})
              </button>
            )}
            {videos.length > 0 && (
              <button
                onClick={() => setMediaType('video')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all backdrop-blur-sm ${
                  mediaType === 'video'
                    ? 'bg-white text-gray-900'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Videos ({videos.length})
              </button>
            )}
          </div>

          {/* Media Content */}
          <div className="relative w-full h-full flex items-center justify-center">
            {mediaType === 'video' && videos.length > 0 ? (
              <video
                src={videos[0]}
                className="max-w-full max-h-full object-contain"
                controls
                autoPlay
              />
            ) : mediaType === 'image' && images.length > 0 ? (
              <>
                <img
                  src={images[currentIndex]}
                  alt={`Image ${currentIndex + 1}`}
                  className="max-w-full max-h-full object-contain"
                />

                {/* Navigation Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={prevMedia}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm transition-colors"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={nextMedia}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm transition-colors"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </>
            ) : null}
          </div>

          {/* Image Counter & Dots */}
          {mediaType === 'image' && images.length > 1 && (
            <>
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-white/10 text-white px-3 py-1 rounded-lg text-sm backdrop-blur-sm">
                {currentIndex + 1} / {images.length}
              </div>
              
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      idx === currentIndex
                        ? 'bg-white scale-125'
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default MediaModal
