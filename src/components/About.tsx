import FadeIn from './FadeIn'

export default function About() {
  return (
    <section className="py-[var(--spacing-section-gap)] px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)]" id="about">
      <div className="max-w-[var(--spacing-container-max)] mx-auto">
        <FadeIn className="flex flex-col justify-center items-center text-center">
          <h2 className="text-[32px] leading-[40px] tracking-[-0.02em] font-bold text-on-surface dark:text-dark-on-surface mb-[var(--spacing-stack-sm)]">
            About Me
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-[var(--spacing-stack-lg)]"></div>
          <p className="text-[18px] leading-[28px] text-on-surface-variant dark:text-dark-on-surface-variant mb-[var(--spacing-stack-md)] max-w-3xl">
            I'm a web developer passionate about building digital solutions that make an impact. From organizational portals and academic platforms to SaaS products with AI integration, I turn ideas into functional, well-crafted web experiences.
          </p>
          <p className="text-[16px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant mb-[var(--spacing-stack-lg)] max-w-3xl">
            My work spans web portals, financial management systems, election platforms, and smart business tools — always focused on clean design, solid performance, and real-world usability.
          </p>
          <div className="flex items-center gap-[var(--spacing-stack-md)]">
            <div className="flex flex-col items-start">
              <span className="text-[24px] leading-[32px] font-semibold text-primary">3+</span>
              <span className="text-[12px] leading-[16px] font-bold tracking-[0.05em] text-outline dark:text-dark-outline uppercase">Years Exp</span>
            </div>
            <div className="w-px h-10 bg-outline-variant/30"></div>
            <div className="flex flex-col items-start">
              <span className="text-[24px] leading-[32px] font-semibold text-secondary">10+</span>
              <span className="text-[12px] leading-[16px] font-bold tracking-[0.05em] text-outline dark:text-dark-outline uppercase">Projects</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
