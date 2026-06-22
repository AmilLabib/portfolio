import { useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'

interface Project {
  title: string
  category: string
  description: string
  longDescription: string
  image: string
  images: string[]
  tags: string[]
  link: string
}

interface ProjectModalProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!project) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal Content */}
          <motion.div
            className="relative w-full max-w-[800px] max-h-[90vh] overflow-y-auto rounded-2xl bg-surface dark:bg-dark-surface-container border border-outline-variant/30 dark:border-dark-outline-variant/30 shadow-2xl hide-scrollbar"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Carousel */}
            <div className="relative group/carousel">
              <div className="overflow-hidden rounded-t-2xl" ref={emblaRef}>
                <div className="flex">
                  {project.images.map((img, index) => (
                    <div className="flex-[0_0_100%] min-w-0" key={index}>
                      <div className="aspect-video">
                        <img
                          src={img}
                          alt={`${project.title} - Slide ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Arrows */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={scrollPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-dark-surface-container-high/90 backdrop-blur-md flex items-center justify-center shadow-lg opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-200 hover:scale-110 cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <svg className="w-5 h-5 text-on-surface dark:text-dark-on-surface" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={scrollNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-dark-surface-container-high/90 backdrop-blur-md flex items-center justify-center shadow-lg opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-200 hover:scale-110 cursor-pointer"
                    aria-label="Next slide"
                  >
                    <svg className="w-5 h-5 text-on-surface dark:text-dark-on-surface" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-[28px] leading-[36px] font-bold text-on-surface dark:text-dark-on-surface">
                  {project.title}
                </h3>
                <span className="shrink-0 px-3 py-1 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-fixed-dim rounded-full font-bold text-[12px] tracking-[0.05em]">
                  {project.category}
                </span>
              </div>

              {/* Long Description */}
              <p className="text-[16px] leading-[26px] text-on-surface-variant dark:text-dark-on-surface-variant mb-6">
                {project.longDescription}
              </p>

              {/* Tags */}
              <div className="mb-6">
                <h4 className="text-[13px] font-bold uppercase tracking-[0.08em] text-on-surface-variant/60 dark:text-dark-on-surface-variant/60 mb-3">
                  Built with
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-lg bg-surface-container-high dark:bg-dark-surface-container-high text-on-surface dark:text-dark-on-surface text-[13px] font-semibold border border-outline-variant/20 dark:border-dark-outline-variant/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Project Link */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-semibold text-[14px] tracking-[0.02em] hover:opacity-90 transition-opacity"
              >
                View Project
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
