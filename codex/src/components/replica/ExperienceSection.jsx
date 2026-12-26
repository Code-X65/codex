const ROLES = [
  {
    period: 'Mar 2024 — Feb 2026',
    label: 'ROLE 01 · DECLACRUZ INNOVATIONS',
    title: 'Full-Stack Developer',
    summary:
      'Led the design and development of end-to-end digital solutions including websites, web applications, and internal tools for clients across multiple industries.',
    leftPoints: [
      'Owned the full development lifecycle — requirements analysis, system architecture, frontend and backend implementation, deployment, and post-launch optimization.',
      'Built scalable applications using React, Next.js, Node.js, SQL, and Python, ensuring high performance, security, and maintainability.',
      'Drove responsive and mobile-first design standards, delivering consistent user experiences across devices.',
    ],
    rightPoints: [
      'Collaborated directly with stakeholders to translate business needs into technical solutions, improving delivery speed and product quality.',
      'Mentored developers and enforced clean code practices, improving team efficiency and long-term maintainability.',
    ],
  },
  {
    period: 'Aug 2023 — Oct 2024',
    label: 'ROLE 02 · INNOSPHERE CONSULTING',
    title: 'Full-Stack Developer',
    summary:
      'Developed and maintained customized backend solutions tailored to client business requirements and operational needs.',
    leftPoints: [
      'Designed and implemented RESTful APIs, backend business logic, and relational database operations.',
      'Collaborated with Business Analysts, senior developers, and frontend engineers to deliver functional software solutions.',
      'Integrated third-party APIs and external services to enhance application capabilities.',
    ],
    rightPoints: [
      'Implemented authentication, user management, and role-based access control.',
      'Leveraged AI-assisted development tools to accelerate implementation, debugging, and problem-solving.',
      'Contributed to application testing, performance optimization, maintenance, and technical documentation.',
    ],
  },
  {
    period: 'Feb 2021 — Jun 2023',
    label: 'ROLE 03 · KNAPSTACK CREATIVE',
    title: 'Senior Backend Developer',
    summary:
      'Designed and developed scalable backend architectures and RESTful APIs supporting client-facing web applications and digital business solutions.',
    leftPoints: [
      'Implemented business logic, database management, authentication, authorization, and third-party service integrations.',
      'Collaborated with cross-functional teams to translate business requirements into reliable and maintainable software solutions.',
      'Optimized database queries, API performance, and backend processing through efficient architecture and caching strategies.',
    ],
    rightPoints: [
      'Developed reusable backend services and automated workflows to improve operational efficiency and accelerate project delivery.',
      'Led backend development activities, conducted code reviews, and provided technical guidance to junior developers.',
      'Supported application testing, deployment, production maintenance, and technical documentation.',
    ],
  },
  {
    period: 'Product & Engineering',
    label: 'ROLE 04 · CORE CONNECT ACADEMY',
    title: 'Full-Stack & Backend Engineer',
    summary:
      'Contributed to the development of a learning management platform designed to support students, tutors, and administrators.',
    leftPoints: [
      'Built student and tutor dashboards, lesson management, and learning progress tracking.',
      'Implemented administrative functionality, authentication, and subscription management.',
    ],
    rightPoints: [
      'Delivered full-stack development, backend engineering, business logic implementation, and API integration.',
      'Supported ongoing application improvements and platform scalability.',
    ],
  },
]

export default function ExperienceSection() {
  return (
    <section className="py-20 border-b border-brand-cardBorder/60" id="experience">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-3">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-4">
            /EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.1] font-sans">
            A timeline of
            <br />
            work.
          </h2>
        </div>

        <div className="lg:col-span-9 divide-y divide-[#181d27] border-t border-[#181d27]">
          {ROLES.map((role) => (
            <article key={role.label} className="py-10 first:pt-0">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start mb-3">
                <div className="md:col-span-3 font-mono text-xs text-[#a3e635] font-medium pt-0.5">
                  {role.period}
                </div>
                <div className="md:col-span-9">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block mb-1">
                    {role.label}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans mb-3">
                    {role.title}
                  </h3>
                  <p className="text-neutral-400 font-sans text-xs sm:text-[13px] leading-relaxed mb-6">
                    {role.summary}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 font-mono text-xs text-neutral-400 leading-relaxed">
                    <div className="space-y-3">
                      {role.leftPoints.map((point) => (
                        <div key={point} className="flex items-start gap-2">
                          <span className="text-[#a3e635] font-bold shrink-0">+</span>
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-3">
                      {role.rightPoints.map((point) => (
                        <div key={point} className="flex items-start gap-2">
                          <span className="text-[#a3e635] font-bold shrink-0">+</span>
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
