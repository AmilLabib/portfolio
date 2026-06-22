import FadeIn, { StaggerChild } from './FadeIn'

const experiences = [
  {
    title: 'Data Annotator & Fact-Checker',
    company: 'Data Annotation Tech',
    location: 'Remote, Indonesia',
    companyColor: 'text-primary',
    period: 'Mar 2026 – Present',
    description: [
      'Evaluated and verified AI model outputs for accuracy, ensuring high-quality data annotation for machine learning development.',
      'Conducted rigorous fact-checking on complex data sets to refine agentic workflows and improve Large Language Model (LLM) reliability.',
    ],
    active: true,
  },
  {
    title: 'Head of Web Developer Division',
    company: 'Campus Student Election Commission',
    location: 'South Tangerang, Banten',
    companyColor: 'text-secondary',
    period: 'Nov 2025 – Dec 2025',
    description: [
      'Developed a secure and responsive e-voting web application using React.js and Tailwind CSS, delivering a seamless and accessible digital voting experience for students.',
      'Deployed the platform and managed DNS configurations via Cloudflare, ensuring high availability and protecting the system from traffic spikes and potential DDoS attacks during peak election hours.',
      'Collaborated with the election committee to implement intuitive UI components, streamlining the voting process and contributing to high voter turnout.',
    ],
    active: false,
  },
]

export default function Experience() {
  return (
    <section className="py-[var(--spacing-section-gap)] px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] bg-surface-container-low/30 dark:bg-dark-surface-container-low/30" id="experience">
      <div className="max-w-3xl mx-auto">
        <FadeIn className="text-center mb-16">
          <h2 className="text-[32px] leading-[40px] tracking-[-0.02em] font-bold text-on-surface dark:text-dark-on-surface mb-[var(--spacing-stack-sm)]">
            Professional Journey
          </h2>
        </FadeIn>
        <div className="relative border-l border-outline-variant/30 ml-4 md:ml-0 md:pl-8 space-y-12">
          {experiences.map((exp, index) => (
            <StaggerChild key={exp.title} index={index}>
              <div className="relative pl-8 md:pl-0">
                <div className={`absolute -left-[41px] md:-left-10 top-1 w-5 h-5 rounded-full ${exp.active ? 'bg-white dark:bg-dark-surface border-4 border-primary shadow-sm' : 'bg-surface-variant dark:bg-dark-surface-container-high border-4 border-white dark:border-dark-surface shadow-sm'} z-10`}></div>
                <div className={`glass-panel rounded-xl p-6 ${exp.active ? 'ambient-shadow' : 'border-dashed'} hover:bg-white/80 dark:hover:bg-white/10 transition-colors duration-300`}>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-2">
                    <div>
                      <h3 className="text-[24px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface">
                        {exp.title}
                      </h3>
                      <p className={`text-[14px] leading-[20px] font-semibold tracking-[0.02em] ${exp.companyColor}`}>
                        {exp.company} <span className="font-normal text-outline dark:text-dark-outline">· {exp.location}</span>
                      </p>
                    </div>
                    <span className="text-[12px] leading-[16px] font-bold tracking-[0.05em] text-outline dark:text-dark-outline px-3 py-1 bg-surface-variant dark:bg-dark-surface-container-high rounded-full self-start md:self-auto">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="list-disc list-inside space-y-2">
                    {exp.description.map((point, i) => (
                      <li key={i} className="text-[16px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StaggerChild>
          ))}
        </div>
      </div>
    </section>
  )
}
