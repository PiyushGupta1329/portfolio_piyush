import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import MediaModal from './MediaModal'

const ProjectCard = ({ project, index }) => {
  const [images, setImages] = useState([])
  const [videos, setVideos] = useState([])
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showVideo, setShowVideo] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalInitialIndex, setModalInitialIndex] = useState(0)
  const [modalInitialType, setModalInitialType] = useState('image')

  const maxLength = 120
  const shouldTruncate = project.description.length > maxLength
  const displayDescription =
    shouldTruncate && !isExpanded
      ? project.description.slice(0, maxLength) + '...'
      : project.description

  useEffect(() => {
    const foundImages = []
    const foundVideos = []

    if (project.folder === 'raahi') {
      for (let i = 1; i <= 6; i++) {
        foundImages.push(`/images/projects/raahi/prototypepic_${i}.jpg`)
      }
      foundVideos.push('/videos/projects/raahi/RAAHI SIH24 video.mp4')
    }

    if (project.folder === 'ucl') {
      foundImages.push('/images/projects/ucl/Screenshot 2025-12-22 231556.png')
      foundImages.push('/images/projects/ucl/Screenshot 2025-12-22 231606.png')
      foundImages.push('/images/projects/ucl/Screenshot 2025-12-22 231617.png')
    }

    if (project.folder === 'manifyy') {
      for (let i = 1; i <= 6; i++) {
        foundImages.push(`/images/projects/manifyy/Manifyy${i}.png`)
      }
    }

    setImages(foundImages)
    setVideos(foundVideos)
  }, [project.folder])

  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev + 1) % images.length)

  const prevImage = () =>
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)

  const openModal = (type = 'image', index = 0) => {
    setModalInitialType(type)
    setModalInitialIndex(index)
    setModalOpen(true)
  }

  return (
    <>
      <MediaModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        images={images}
        videos={videos}
        initialIndex={modalInitialIndex}
        initialType={modalInitialType}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -8 }}
        className="card group overflow-hidden"
      >
        {/* MEDIA */}
        <div className="relative mb-4 -mt-6 -mx-6 h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
          {showVideo && videos.length > 0 ? (
            <video
              key="project-video"
              src={videos[0]}
              className="w-full h-full object-cover"
              controls
              muted
              playsInline
              preload="metadata"
            />
          ) : images.length > 0 ? (
            <>
              <img
                src={images[currentImageIndex]}
                alt={project.title}
                className="w-full h-full object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                onClick={() => openModal('image', currentImageIndex)}
              />

              {images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      prevImage()
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow opacity-0 group-hover:opacity-100"
                  >
                    ‹
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      nextImage()
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow opacity-0 group-hover:opacity-100"
                  >
                    ›
                  </button>
                </>
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              {project.title}
            </div>
          )}

          {/* ✅ FIX: overlay does NOT block clicks */}
          <div
            className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-20 pointer-events-none`}
          />

          {/* TOGGLE */}
          <div className="absolute top-3 right-3 flex gap-2">
            {images.length > 0 && (
              <button
                onClick={() => setShowVideo(false)}
                className={`px-3 py-1 rounded ${
                  !showVideo ? 'bg-white text-black' : 'bg-black/40 text-white'
                }`}
              >
                Images
              </button>
            )}

            {videos.length > 0 && (
              <button
                onClick={() => setShowVideo(true)}
                className={`px-3 py-1 rounded ${
                  showVideo ? 'bg-white text-black' : 'bg-black/40 text-white'
                }`}
              >
                Video
              </button>
            )}
          </div>
        </div>

        {/* CONTENT */}
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

        <p className="text-gray-600 mb-2">{displayDescription}</p>

        {shouldTruncate && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-primary-600 text-sm mb-4"
          >
            {isExpanded ? 'Read less' : 'Read more'}
          </button>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="bg-gray-700 text-white px-3 py-1 rounded text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mb-4">
          <span className="text-sm text-gray-400">Team Size: </span>
          <span className="text-sm font-medium text-gray-300">{project.teamSize} member{project.teamSize > 1 ? 's' : ''}</span>
        </div>

        <a
          href={project.link}
          className="text-primary-600 font-medium inline-flex items-center gap-2"
        >
          View Project →
        </a>
      </motion.div>
    </>
  )
}

export default ProjectCard

