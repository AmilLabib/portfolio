import { useState } from 'react'
import FadeIn, { StaggerChild } from './FadeIn'
import ProjectModal from './ProjectModal'

const projects = [
  {
    title: 'PKAKP Web Portal',
    category: 'Website',
    description: 'Official digital publication platform for the Center for Public Accounting and Finance Studies at PKN STAN.',
    longDescription: 'Developed the official digital publication platform for Pusat Kajian Akuntansi dan Keuangan Publik (PKAKP) PKN STAN. The website features a clean, distraction-free aesthetic optimized for reading experience. It serves as the primary information hub for fiscal, accounting, and public finance research articles, as well as documentation of student achievements. Development focused on intuitive navigation and responsive layouts to facilitate real-time access to financial literacy for the academic community and the public.',
    image: '/projects/pkakp-1.png',
    images: [
      '/projects/pkakp-1.png',
      '/projects/pkakp-2.png',
      '/projects/pkakp-3.png',
      '/projects/pkakp-4.png',
      '/projects/pkakp-5.png',
    ],
    tags: [],
    link: 'https://pkakp.app/',
  },
  {
    title: 'KSPM PKN STAN',
    category: 'Web App',
    description: 'Education & Development hub for the Capital Market Study Group, integrating competition tracking and market research.',
    longDescription: 'Built and managed the representative portal for Kelompok Studi Pasar Modal (KSPM) PKN STAN, designed as a dedicated Education & Development hub. The platform integrates essential features such as capital market competition mapping, macroeconomic indicator tracking, equity research materials, and daily news updates. Deployed on Vercel infrastructure for fast and interactive performance, the platform serves as a digital catalyst for students to dive deeper into investment, financial modeling, and market analysis.',
    image: '/projects/kspm-1.png',
    images: [
      '/projects/kspm-1.png',
      '/projects/kspm-2.png',
      '/projects/kspm-3.png',
      '/projects/kspm-4.png',
      '/projects/kspm-5.png',
    ],
    tags: [],
    link: 'https://kspmpknstan.vercel.app/',
  },
  {
    title: 'PSKC Portal',
    category: 'Website',
    description: 'Comprehensive information and literature portal for the Center for Customs and Excise Studies at PKN STAN.',
    longDescription: 'Designed a comprehensive information and literature portal for PSKC PKN STAN. The website features a structured content management system for managing digital libraries, customs research articles (including CPO analysis, E-Seal innovation, and excise supervision), and academic event integration. The platform supports the digitalization of technical customs and excise literature while strengthening student research collaboration through an organized and accessible digital space.',
    image: '/projects/pskc-1.png',
    images: [
      '/projects/pskc-1.png',
      '/projects/pskc-2.png',
      '/projects/pskc-3.png',
      '/projects/pskc-4.png',
    ],
    tags: [],
    link: 'https://pskc.site/',
  },
  {
    title: 'Ledgeris',
    category: 'Web App',
    description: 'Enterprise POS and financial management system with AI-driven smart pricing for retail and F&B businesses.',
    longDescription: 'An integrated Point of Sales (POS) and financial management application designed specifically for the retail and F&B sector. Ledgeris combines an intuitive cashier system with a Smart Pricing Engine module that provides intelligent price recommendations based on real-time market snapshot data. Equipped with an interactive dashboard tracking Revenue and Net Income performance, along with advanced features like Chart of Accounts and Data Driven Audit. This all-in-one solution digitizes daily operations while delivering precise financial analytics for business owners.',
    image: '/projects/ledgeris-1.png',
    images: [
      '/projects/ledgeris-1.png',
      '/projects/ledgeris-2.png',
      '/projects/ledgeris-3.png',
      '/projects/ledgeris-4.png',
    ],
    tags: [],
    link: 'https://ledgeris.vercel.app/',
  },
  {
    title: 'Fishy Ledger',
    category: 'SaaS',
    description: 'Smart aquaculture financial and management platform with AI assistant for the fishery industry.',
    longDescription: 'Built a SaaS operational and financial management platform focused on the fishery sector — "Smart Finance, Aquaculture Business Levels Up." Fishy Ledger offers commodity-specific inventory management for seafood and aquaculture, weather forecast integration (crucial for the fishing industry), and an AI-powered Smart Workforce feature for evaluating employee Role Suitability Match. On the financial side, the platform delivers a real-time financial metrics dashboard, journaling with direct photo evidence (Camera Integration), and an integrated AI assistant powered by Google Gemini to guide users through accurate financial journal entries.',
    image: '/projects/fishy-1.png',
    images: [
      '/projects/fishy-1.png',
      '/projects/fishy-2.png',
      '/projects/fishy-3.png',
      '/projects/fishy-4.png',
      '/projects/fishy-5.png',
    ],
    tags: [],
    link: 'https://fishyledger.vercel.app/',
  },
  {
    title: 'Pemira PKN STAN 2025',
    category: 'Website',
    description: 'Official web portal for the PKN STAN 2025 student general election, built for transparency and high traffic.',
    longDescription: 'Developed the official web portal for Pemilihan Raya (Pemira) — the student general election at PKN STAN 2025. The platform is designed as a credible and transparent public information center to support the campus democratic process. Features are optimized to present candidate profiles, activity timelines, and election procedural information. The website architecture ensures fast information accessibility, a user-friendly interface, and stable performance under high traffic during the election period.',
    image: '/projects/pemira-4.png',
    images: [
      '/projects/pemira-2.png',
      '/projects/pemira-3.png',
      '/projects/pemira-4.png',
    ],
    tags: [],
    link: 'https://pemirapknstan2025.com/',
  },
  {
    title: 'Asisten Prodi MKN',
    category: 'Website',
    description: 'Centralized academic information hub for the State Finance Management study program assistants at PKN STAN.',
    longDescription: 'Built a centralized academic information hub for the Teaching Assistants of the State Finance Management (MKN) study program at PKN STAN. The platform functions as a digital repository to distribute lab materials, learning modules, mentoring schedules, and academic announcements to students. Design focus was placed on logical navigation structure and content maintainability to support the smooth and efficient teaching and learning activities within the MKN study program.',
    image: '/projects/aspro-1.png',
    images: [
      '/projects/aspro-1.png',
      '/projects/aspro-2.png',
      '/projects/aspro-3.png',
    ],
    tags: [],
    link: 'https://sites.google.com/view/asistenprodimkn/',
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  return (
    <>
      <section className="py-[var(--spacing-section-gap)] overflow-hidden" id="work">
        <FadeIn className="max-w-[var(--spacing-container-max)] mx-auto px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-[32px] leading-[40px] tracking-[-0.02em] font-bold text-on-surface dark:text-dark-on-surface mb-[var(--spacing-stack-sm)]">
              Projects
            </h2>
            <p className="text-[16px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant">
              Web platforms and applications I've built for organizations and businesses.
            </p>
          </div>
        </FadeIn>

        <div className="max-w-[var(--spacing-container-max)] mx-auto px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--spacing-gutter)]">
          {projects.map((project, index) => (
            <StaggerChild key={project.title} index={index}>
              <div
                className="group h-full cursor-pointer"
                onClick={() => handleProjectClick(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleProjectClick(project)
                  }
                }}
                aria-label={`View details for ${project.title}`}
              >
                <div className="glass-panel rounded-xl overflow-hidden ambient-shadow p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:bg-white/90 dark:group-hover:bg-white/10 h-full">
                  <div className="relative aspect-video rounded-lg overflow-hidden mb-[var(--spacing-stack-md)]">
                    <img
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src={project.image}
                      alt={project.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <span className="text-white font-semibold text-[14px] tracking-[0.02em] flex items-center gap-2">
                        View Case Study
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <div className="px-4 pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-[24px] leading-[32px] font-semibold text-on-surface dark:text-dark-on-surface">
                        {project.title}
                      </h3>
                      <span className="px-3 py-1 bg-surface-variant dark:bg-dark-surface-container-high text-on-surface-variant dark:text-dark-on-surface-variant rounded-full font-bold text-[12px] tracking-[0.05em]">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-[16px] leading-[24px] text-on-surface-variant dark:text-dark-on-surface-variant">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerChild>
          ))}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  )
}
