import FadeIn from './FadeIn'

const socialLinks = [
  { href: '#', label: 'LinkedIn' },
  { href: '#', label: 'Dribbble' },
  { href: '#', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="bg-surface dark:bg-dark-surface border-t border-outline-variant/30 py-[var(--spacing-stack-lg)] transition-colors duration-300">
      <FadeIn>
        <div className="max-w-[var(--spacing-container-max)] mx-auto px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] flex flex-col md:flex-row justify-between items-center gap-[var(--spacing-gutter)]">
          <div className="text-[24px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface">
            AMIL.DEV
          </div>
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                className="text-[12px] leading-[16px] font-bold tracking-[0.05em] text-on-surface-variant hover:text-primary transition-colors duration-300 dark:text-dark-on-surface-variant dark:hover:text-primary-fixed-dim"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-[12px] leading-[16px] text-outline dark:text-dark-outline">
            © 2026 Amil Labib. All rights reserved.
          </p>
        </div>
      </FadeIn>
    </footer>
  )
}
