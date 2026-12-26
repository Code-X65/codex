import { useEffect } from 'react'

/**
 * Right-hand slide-over drawer displaying a structured 5-part case study
 * for any selected project.
 */
export default function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const thumbnails = project.thumbnails?.length
    ? project.thumbnails
    : project.img
      ? [{ src: project.img, alt: project.alt || project.title, caption: 'Primary interface preview' }]
      : []

  const caseStudy = project.caseStudy || {}

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Centered Modal Pop-up */}
      <aside className="relative z-10 w-full max-w-5xl max-h-[90vh] bg-[#07080a] border border-[#1f2633] shadow-2xl flex flex-col overflow-hidden animate-[modalPopIn_0.2s_ease-out]">
        <style>{`
          @keyframes modalPopIn {
            from { transform: scale(0.96) translateY(8px); opacity: 0; }
            to { transform: scale(1) translateY(0); opacity: 1; }
          }
        `}</style>

        {/* Sticky Drawer Header */}
        <div className="px-6 py-5 border-b border-[#181d27] bg-[#090a0d] flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] mb-1.5">
              <span className="text-[#bbf451] uppercase tracking-widest font-semibold">
                /CASE_STUDY
              </span>
              {project.category && (
                <span className="text-neutral-500 uppercase tracking-wider">
                  · {project.category}
                </span>
              )}
              {project.arrangement && (
                <span className="px-1.5 py-0.5 border border-[#bbf451]/40 text-[#bbf451] text-[9px] uppercase tracking-widest">
                  {project.arrangement}
                </span>
              )}
            </div>
            <h2
              id="case-study-title"
              className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="px-3 py-1.5 border border-[#212733] bg-[#0c0e12] text-neutral-300 hover:text-[#bbf451] hover:border-[#bbf451]/50 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer shrink-0"
          >
            ESC ✕
          </button>
        </div>

        {/* Scrollable 2-Column Body */}
        <div className="flex-1 overflow-y-auto px-6 py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Product Thumbnails & Tech Stack */}
            <div className="lg:col-span-5 space-y-6">
              <section className="space-y-3">
                <span className="text-[10px] font-mono text-[#bbf451] uppercase tracking-widest block">
                  04 // PRODUCT_THUMBNAILS
                </span>
                {thumbnails.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {thumbnails.map((thumb) => (
                      <figure
                        key={thumb.src}
                        className="bg-[#090a0d] border border-[#1b2029] overflow-hidden"
                      >
                        <img
                          src={thumb.src}
                          alt={thumb.alt}
                          className="w-full h-auto max-h-72 object-cover object-top"
                        />
                        {thumb.caption && (
                          <figcaption className="px-4 py-2.5 border-t border-[#181d27] font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
                            {thumb.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                ) : (
                  <div className="bg-[#090a0d] border border-[#1b2029] p-4 font-mono text-xs text-neutral-500">
                    No product thumbnails attached yet.
                  </div>
                )}
              </section>

              {/* 3. Tech Stack */}
              <section className="space-y-3 border-t border-[#181d27] pt-5">
                <span className="text-[10px] font-mono text-[#bbf451] uppercase tracking-widest block">
                  03 // TECH_STACK
                </span>
                <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                  {(project.tags || []).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-[#111318] text-neutral-200 border border-[#202530]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column: Overview, MVP Scope, Product Boundary, Role & Challenges */}
            <div className="lg:col-span-7 space-y-7">
              {/* Overview */}
              <p className="text-sm text-neutral-300 leading-relaxed font-sans border-l-2 border-[#bbf451] pl-4">
                {project.desc}
              </p>

              {/* 1. MVP Scope */}
              <section className="space-y-3 border-t border-[#181d27] pt-5">
                <span className="text-[10px] font-mono text-[#bbf451] uppercase tracking-widest block">
                  01 // MVP_SCOPE
                </span>
                <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-sans">
                  {caseStudy.mvpScope?.summary}
                </p>
                {caseStudy.mvpScope?.deliverables?.length > 0 && (
                  <ul className="space-y-2 font-mono text-xs text-neutral-400 pt-1">
                    {caseStudy.mvpScope.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#bbf451] font-bold shrink-0">+</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* 2. Product Boundary */}
              <section className="space-y-3 border-t border-[#181d27] pt-5">
                <span className="text-[10px] font-mono text-[#bbf451] uppercase tracking-widest block">
                  02 // PRODUCT_BOUNDARY
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#090a0d] border border-[#1b2029] p-4">
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">
                      IN SCOPE
                    </span>
                    <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                      {caseStudy.productBoundary?.inScope}
                    </p>
                  </div>
                  <div className="bg-[#090a0d] border border-[#1b2029] p-4">
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">
                      OUT OF SCOPE / BOUNDARY
                    </span>
                    <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                      {caseStudy.productBoundary?.outOfScope}
                    </p>
                  </div>
                </div>
              </section>

              {/* 5. My Role & Challenges Faced */}
              <section className="space-y-4 border-t border-[#181d27] pt-5 pb-2">
                <span className="text-[10px] font-mono text-[#bbf451] uppercase tracking-widest block">
                  05 // MY_ROLE_&_CHALLENGES_FACED
                </span>
                <div className="bg-[#090a0d] border border-[#1b2029] p-4">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-1.5">
                    ROLE &amp; OWNERSHIP
                  </span>
                  <p className="text-xs sm:text-[13px] text-neutral-200 leading-relaxed font-sans">
                    {caseStudy.roleSummary || project.role || 'Full-Stack / Product Engineering'}
                  </p>
                </div>
                <div className="bg-[#090a0d] border border-[#1b2029] p-4 space-y-2">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block">
                    CHALLENGES FACED
                  </span>
                  <ul className="space-y-2 font-mono text-xs text-neutral-400">
                    {(caseStudy.challenges || []).map((challenge) => (
                      <li key={challenge} className="flex items-start gap-2">
                        <span className="text-[#bbf451] font-bold shrink-0">!</span>
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Sticky Drawer Footer */}
        <div className="px-6 py-4 border-t border-[#181d27] bg-[#090a0d] flex items-center justify-between gap-4 font-mono text-xs shrink-0">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#bbf451] text-black font-bold uppercase tracking-wider hover:bg-[#a3e635] transition-colors inline-flex items-center gap-1.5"
            >
              <span>{project.urlLabel || 'View project'}</span>
              <span>↗</span>
            </a>
          ) : (
            <span className="text-neutral-500 text-[11px] uppercase tracking-wider">
              Internal / Private Case Study
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-neutral-400 hover:text-white uppercase tracking-wider cursor-pointer"
          >
            Close
          </button>
        </div>
      </aside>
    </div>
  )
}
