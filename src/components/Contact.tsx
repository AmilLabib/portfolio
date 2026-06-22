import FadeIn from './FadeIn'

export default function Contact() {
  return (
    <section
      className="py-[var(--spacing-section-gap)] px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] relative overflow-hidden"
      id="contact"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 z-[-1] flex items-center justify-center pointer-events-none">
        <div className="w-full max-w-3xl aspect-square rounded-full bg-primary/5 blur-[100px]"></div>
      </div>

      <FadeIn>
        <div className="max-w-4xl mx-auto text-center glass-panel p-12 md:p-24 rounded-3xl ambient-shadow">
          <h2 className="text-[32px] leading-[40px] tracking-[-0.02em] font-bold text-on-surface dark:text-dark-on-surface mb-[var(--spacing-stack-md)]">
            Let's create something extraordinary together.
          </h2>
          <p className="text-[18px] leading-[28px] text-on-surface-variant dark:text-dark-on-surface-variant mb-[var(--spacing-stack-lg)] max-w-2xl mx-auto">
            I'm currently available for freelance opportunities and full-time roles. If you have a project that needs a touch of luminous clarity, I'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-white font-semibold text-[14px] tracking-[0.02em] hover:shadow-[0_8px_16px_rgba(0,80,203,0.3)] transition-all duration-300 hover:scale-[1.02]"
              href="mailto:amillabibmakarim@gmail.com"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              amillabibmakarim@gmail.com
            </a>
            <a
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full glass-panel text-primary font-semibold text-[14px] tracking-[0.02em] hover:bg-white/90 dark:hover:bg-white/10 transition-all duration-300"
              href="#"
            >
              Download Resume
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
