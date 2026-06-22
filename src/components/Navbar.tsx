import { useState } from 'react'
import { motion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-0 w-full z-50 glass-panel shadow-sm transition-all duration-300"
    >
      <div className="max-w-[var(--spacing-container-max)] mx-auto px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] flex justify-between items-center h-20">
        {/* Brand */}
        <a
          className="text-[32px] leading-[40px] font-bold tracking-tighter text-primary"
          href="#"
        >
          AMIL
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-[var(--spacing-stack-lg)]">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
              className="text-[14px] leading-[20px] font-semibold tracking-[0.02em] text-on-surface-variant hover:text-primary transition-colors duration-300 dark:text-dark-on-surface-variant dark:hover:text-primary-fixed-dim"
              href={link.href}
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <ThemeToggle />
          {/* CTA Desktop */}
          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="hidden md:inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white font-semibold text-[14px] tracking-[0.02em] hover:opacity-90 transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-[0_8px_16px_rgba(0,80,203,0.2)]"
            href="#contact"
          >
            Hire Me
          </motion.a>
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-primary p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden glass-panel border-t border-white/20 dark:border-white/10 px-[var(--spacing-margin-mobile)] py-6 space-y-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="block text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors dark:text-dark-on-surface-variant"
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white font-semibold text-[14px] tracking-[0.02em] w-full"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Hire Me
          </a>
        </motion.div>
      )}
    </motion.nav>
  )
}
