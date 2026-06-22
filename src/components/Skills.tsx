import FadeIn, { StaggerChild } from './FadeIn'

const skills = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    title: 'UI/UX Design',
    description: 'Designing user-centered interfaces with clean layouts and intuitive interactions.',
    tags: ['Figma', 'Wireframing'],
    color: 'primary',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    title: 'Web Development',
    description: 'Building full-stack web applications with modern frameworks and databases.',
    tags: ['Next.js', 'React.js', 'PostgreSQL'],
    color: 'secondary',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
    title: 'Data Annotation',
    description: 'Labeling and structuring datasets for machine learning and AI model training.',
    tags: ['Indonesian', 'Machine Learning', 'Programming'],
    color: 'tertiary',
  },
]

export default function Skills() {
  return (
    <section className="py-[var(--spacing-section-gap)] px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] bg-surface-container-low/50 dark:bg-dark-surface-container-low/50 relative" id="skills">
      <div className="max-w-[var(--spacing-container-max)] mx-auto relative z-10">
        <FadeIn className="text-center mb-16">
          <h2 className="text-[32px] leading-[40px] tracking-[-0.02em] font-bold text-on-surface dark:text-dark-on-surface mb-[var(--spacing-stack-sm)]">
            What I Do
          </h2>
          <p className="text-[16px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl mx-auto">
            From design to development to data — building end-to-end digital solutions.
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--spacing-gutter)]">
          {skills.map((skill, index) => (
            <StaggerChild key={skill.title} index={index}>
              <div className="glass-panel rounded-xl p-8 ambient-shadow hover:-translate-y-2 transition-transform duration-300 h-full">
                <div className={`w-12 h-12 rounded-lg bg-${skill.color}/10 flex items-center justify-center mb-[var(--spacing-stack-md)] text-${skill.color}`}>
                  {skill.icon}
                </div>
                <h3 className="text-[24px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface mb-[var(--spacing-stack-sm)]">
                  {skill.title}
                </h3>
                <p className="text-[16px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant mb-[var(--spacing-stack-md)]">
                  {skill.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#F0E6FF] dark:bg-secondary/20 text-primary dark:text-primary-fixed-dim rounded-full font-bold text-[12px] tracking-[0.05em]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerChild>
          ))}
        </div>
      </div>
    </section>
  )
}
