import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center relative px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] pt-32 pb-[var(--spacing-section-gap)]">
      <div className="max-w-[var(--spacing-container-max)] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center lg:items-end z-10">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-[var(--spacing-stack-md)] px-4 py-1.5 rounded-full glass-panel text-primary font-bold text-[12px] uppercase tracking-widest shadow-sm"
          >
            Technology Enthusiast
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-[40px] leading-[48px] tracking-[-0.02em] font-extrabold md:text-[72px] md:leading-[80px] md:tracking-[-0.04em] text-on-surface dark:text-dark-on-surface mb-[var(--spacing-stack-lg)]"
          >
            Hi, I'm <span className="text-gradient">Amil Labib</span>. <br />
            Crafting digital experiences that inspire.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-[18px] leading-[28px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl mx-auto lg:ml-0 mb-[var(--spacing-stack-lg)]"
          >
            I develop full-stack web solutions and sharpen AI intelligence through expert data annotation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-[var(--spacing-stack-md)]"
          >
            <a
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold text-[14px] tracking-[0.02em] hover:shadow-[0_12px_24px_rgba(0,80,203,0.3)] transition-all duration-300 hover:scale-[1.02] active:scale-95"
              href="#work"
            >
              View My Work
            </a>
            <a
              className="inline-flex items-center justify-center px-8 py-4 rounded-full glass-panel text-primary font-semibold text-[14px] tracking-[0.02em] hover:bg-white/90 dark:hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] active:scale-95"
              href="#contact"
            >
              Let's Talk
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative hidden lg:flex items-end justify-center h-full"
        >
          {/* Placeholder portrait */}
          <div className="w-130 h-96 rounded-2xl flex items-center justify-center">
            <img src="/amil.png" alt="" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
