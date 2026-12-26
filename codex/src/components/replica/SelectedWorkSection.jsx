import { useState } from 'react'
import { smoothScrollTo } from '../../utils/scrollHelper'
import CaseStudyDrawer from './CaseStudyDrawer'

const PROJECTS = [
  {
    "num": "01 - EDTECH LMS PLATFORM // CORE CONNECT ACADEMY",
    "badge": "FEATURED",
    "title": "Core Connect Academy",
    "desc": "A learning management platform designed to support students, tutors, and administrators. Incorporates student and tutor dashboards, lesson management, learning progress tracking, administrative governance, authentication, and subscription management.",
    "tags": [
      "React",
      "Node.js",
      "REST APIs",
      "SQL",
      "RBAC",
      "Subscriptions",
      "EdTech"
    ],
    "img": "/projects/coreconnect.jpg",
    "alt": "Core Connect Academy learning management platform preview",
    "url": "https://www.coreconnectacademy.com/",
    "featured": true,
    "caseStudy": {
      "mvpScope": {
        "summary": "Core learning management flows for students, tutors, and platform administrators.",
        "deliverables": [
          "Student & tutor dashboards with lesson management",
          "Learning progress tracking and course access control",
          "Authentication, RBAC, and subscription management"
        ]
      },
      "productBoundary": {
        "inScope": "Role-based LMS dashboards, lesson delivery, progress tracking, and subscription billing.",
        "outOfScope": "Native mobile apps and third-party marketplace integrations beyond core academy workflows."
      },
      "roleSummary": "Full-Stack & Backend Engineer — contributed to backend architecture, business logic, API integration, and ongoing application improvements.",
      "challenges": [
        "Coordinating distinct permissions and views across student, tutor, and admin roles.",
        "Keeping subscription state and lesson access synchronized reliably."
      ]
    }
  },
  {
    "num": "02 - FINTECH WEB2 PROJECT",
    "badge": null,
    "title": "flexchange website",
    "desc": "Flexchange is a high-conversion marketing website for a Nigerian gift card exchange platform. Built with Next.js 14 and Tailwind CSS, it showcases seamless onboarding flows, persuasive copy, and a modal-based trade initiation system. The site highlights benefits like unbeatable rates, customer testimonials, and a simple three-step process to guide users from interest to trade execution.",
    "tags": [
      "Next.js 14",
      "Tailwind CSS",
      "React",
      "Marketing",
      "Fintech",
      "Gift Cards"
    ],
    "img": "/projects/flexchange.jpg",
    "alt": "Flexchange website preview",
    "url": "https://www.flexchange.online/",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "High-conversion marketing website and trade-initiation flow for a Nigerian gift card exchange platform.",
        "deliverables": [
          "Responsive landing sections highlighting rates and social proof",
          "Three-step onboarding walkthrough",
          "Modal-based trade initiation flow"
        ]
      },
      "productBoundary": {
        "inScope": "Public marketing site, onboarding flows, and trade initiation entry points.",
        "outOfScope": "Back-office settlement engine and internal treasury tooling."
      },
      "roleSummary": "Frontend Engineer — built responsive marketing pages and interactive trade-initiation modals with Next.js 14 and Tailwind CSS.",
      "challenges": [
        "Communicating trust and transparent exchange steps clearly for first-time visitors.",
        "Maintaining fast page loads and crisp mobile responsiveness across hero and modal flows."
      ]
    }
  },
  {
    "num": "03 - HEALTHTECH WEB2 PROJECT",
    "badge": null,
    "title": "denurx landing page",
    "desc": "This React project is a landing page for a telemedicine mobile app that connects patients with healthcare providers. The primary objective of the landing page is to provide information about the app, its features, benefits, and services. It also includes a form for onboarding two user types: patients and healthcare providers using mailchimp.",
    "tags": [
      "React",
      "Tailwind CSS",
      "Telemedicine",
      "Healthcare",
      "Mailchimp"
    ],
    "img": "/projects/denurx.png",
    "alt": "Denurx telemedicine landing page preview",
    "url": "https://denurx.com/",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "Telemedicine landing page introducing the mobile app and capturing onboarding signups for two distinct user groups.",
        "deliverables": [
          "Feature and service overview sections",
          "Dual-audience onboarding form for patients and healthcare providers",
          "Mailchimp integration for signup collection"
        ]
      },
      "productBoundary": {
        "inScope": "Public product landing page and dual-role Mailchimp onboarding capture.",
        "outOfScope": "In-app video consultation rooms and electronic medical records."
      },
      "roleSummary": "Frontend Engineer — implemented the landing page UI and dual-audience Mailchimp onboarding workflow in React and Tailwind CSS.",
      "challenges": [
        "Tailoring messaging and form fields cleanly for both patients and healthcare providers on one page.",
        "Ensuring reliable form validation and Mailchimp submission feedback."
      ]
    }
  },
  {
    "num": "04 - HR SAAS // FULL-STACK SOFTWARE ENGINEER · REMOTE",
    "badge": "REMOTE",
    "title": "BrightHR",
    "category": "HR SaaS",
    "role": "Full-Stack Software Engineer",
    "arrangement": "Remote",
    "desc": "Developed HR management features for employee records, leave requests, shift scheduling, and administrative workflows.",
    "contributions": [
      "Employee self-service",
      "Approval workflows",
      "REST APIs",
      "Role-based access"
    ],
    "tags": [
      "React.js",
      "Node.js",
      "PostgreSQL",
      "JWT"
    ],
    "img": "/projects/brighthr.png",
    "alt": "BrightHR HR management platform preview",
    "url": "https://www.brighthr.com/",
    "urlLabel": "Product website",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "Core HR management workflows covering employee records, leave requests, shift scheduling, and administrative controls.",
        "deliverables": [
          "Employee self-service portal for profiles and leave requests",
          "Manager approval workflows and shift scheduling views",
          "RESTful APIs and role-based access control"
        ]
      },
      "productBoundary": {
        "inScope": "Employee records, leave & absence approvals, shift scheduling, and RBAC.",
        "outOfScope": "External payroll tax filing and third-party hardware time-clock firmware."
      },
      "roleSummary": "Full-Stack Software Engineer (Remote) — worked across frontend interfaces, REST APIs, and role-based administrative workflows.",
      "challenges": [
        "Modeling overlapping leave, shift, and approval states without conflicting schedules.",
        "Enforcing strict role-based access boundaries across employee and admin endpoints."
      ]
    }
  },
  {
    "num": "05 - RETAIL & INVENTORY MANAGEMENT // BACKEND ENGINEER · REMOTE",
    "badge": "REMOTE",
    "title": "Brightpearl",
    "category": "Retail and inventory management",
    "role": "Backend Engineer",
    "arrangement": "Remote",
    "desc": "Developed backend services supporting inventory, order management, purchasing, and retail operations.",
    "contributions": [
      "Inventory APIs",
      "Order processing",
      "Database modelling",
      "Third-party integrations"
    ],
    "tags": [
      "Fastify",
      "PostgreSQL",
      "Redis",
      "REST API"
    ],
    "img": "/projects/brightpearl.jpg",
    "alt": "Brightpearl retail operations platform preview",
    "url": "https://www.brightpearl.com/",
    "urlLabel": "Product website",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "Backend services supporting multichannel inventory, order management, purchasing, and retail operations.",
        "deliverables": [
          "Inventory and order processing REST APIs",
          "Relational database modeling for stock and purchase workflows",
          "Third-party channel and webhook integrations"
        ]
      },
      "productBoundary": {
        "inScope": "Backend inventory services, order lifecycle APIs, database modeling, and external integrations.",
        "outOfScope": "Point-of-sale hardware drivers and storefront theme rendering."
      },
      "roleSummary": "Backend Engineer (Remote) — designed and maintained backend services, database schemas, and third-party retail integrations.",
      "challenges": [
        "Keeping inventory counts consistent across concurrent order updates and external webhooks.",
        "Optimizing relational queries and caching for high-frequency stock lookups."
      ]
    }
  },
  {
    "num": "06 - EDTECH // FULL-STACK SOFTWARE ENGINEER · REMOTE",
    "badge": "REMOTE",
    "title": "SchoolKit",
    "category": "EdTech",
    "role": "Full-Stack Software Engineer",
    "arrangement": "Remote",
    "desc": "Developed school management features for student records, attendance, fee tracking, results, and parent access.",
    "contributions": [
      "Administrative dashboards",
      "Academic workflows",
      "Payment integration",
      "API development"
    ],
    "tags": [
      "Next.js",
      "Node.js",
      "Paystack",
      "IndexedDB"
    ],
    "img": "/projects/schoolkit.jpg",
    "alt": "SchoolKit school management system preview",
    "url": "https://schoolkit.ng/",
    "urlLabel": "Product website",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "School management workflows for student records, attendance, fee tracking, academic results, and parent access.",
        "deliverables": [
          "Administrative dashboards and academic record workflows",
          "Fee tracking and Paystack payment integration",
          "Attendance, results, and parent-facing APIs"
        ]
      },
      "productBoundary": {
        "inScope": "School administration, student records, attendance, results, fee collection, and parent access.",
        "outOfScope": "Custom hardware biometric scanners and external accounting ERP suites."
      },
      "roleSummary": "Full-Stack Software Engineer (Remote) — built administrative dashboards, academic APIs, payment integration, and offline-capable data flows.",
      "challenges": [
        "Supporting reliable school operations and local caching under intermittent connectivity.",
        "Reconciling fee payment statuses cleanly with Paystack webhooks and student records."
      ]
    }
  },
  {
    "num": "07 - PROJECT MANAGEMENT & COLLABORATION // FRONTEND ENGINEER · REMOTE",
    "badge": "REMOTE",
    "title": "Superthread",
    "category": "Project management and team collaboration",
    "role": "Frontend Engineer",
    "arrangement": "Remote",
    "desc": "Developed interactive interfaces for managing projects, tasks, documentation, and team workflows.",
    "contributions": [
      "Kanban boards",
      "Task management",
      "Responsive interfaces",
      "API integration"
    ],
    "tags": [
      "React.js",
      "TypeScript",
      "Zustand",
      "TanStack Query"
    ],
    "img": "/projects/superthread.jpg",
    "alt": "Superthread project management platform preview",
    "url": "https://www.superthread.com/",
    "urlLabel": "Product website",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "Interactive frontend interfaces for managing projects, tasks, documentation, and team workflows.",
        "deliverables": [
          "Interactive Kanban boards and task management views",
          "Responsive project and documentation interfaces",
          "Client state synchronization and REST API integration"
        ]
      },
      "productBoundary": {
        "inScope": "Frontend task, board, and workspace interfaces plus API integration.",
        "outOfScope": "Backend search indexing infrastructure and native desktop wrappers."
      },
      "roleSummary": "Frontend Engineer (Remote) — built responsive, interactive project and Kanban interfaces with TypeScript, Zustand, and TanStack Query.",
      "challenges": [
        "Maintaining smooth drag-and-drop and optimistic UI updates across dense task boards.",
        "Keeping client cache state synchronized across linked tasks, projects, and docs."
      ]
    }
  },
  {
    "num": "08 - LEGACY WEB2 PROJECT",
    "badge": null,
    "title": "Pulse Code Voting",
    "desc": "A full-stack voting platform that replaces paper ballots at a university awards ceremony. Voters receive a printed QR ticket, cast one vote from their phone, and watch a live leaderboard; organizers manage events, print and revoke tickets, void ballots, and review insights from an administrative control center.",
    "tags": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Voting",
      "Full-stack"
    ],
    "img": "/projects/pulse-voting.jpg",
    "alt": "Pulse Code Voting preview",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "Digital QR-ticket voting platform replacing paper ballots at a university awards ceremony.",
        "deliverables": [
          "QR ticket generation, revocation, and single-vote enforcement",
          "Mobile voting flow and live leaderboard",
          "Organizer admin center for events and ballot auditing"
        ]
      },
      "productBoundary": {
        "inScope": "Event setup, QR ticket lifecycle, mobile ballot casting, and live results.",
        "outOfScope": "Physical badge printing hardware and post-event financial accounting."
      },
      "roleSummary": "Full-Stack Developer — built the React/TypeScript frontend and Node.js/Express/Prisma/PostgreSQL backend.",
      "challenges": [
        "Preventing duplicate votes per QR ticket while keeping the mobile voting flow fast.",
        "Supporting real-time leaderboard updates and admin ballot voiding safely."
      ]
    }
  },
  {
    "num": "09 - AGENCY CONSULTING // KNAPSACK",
    "badge": null,
    "title": "Knapsack",
    "desc": "Professional web consulting and digital architecture platform engineered for service-driven firms and business consultants. Knapsack delivers bespoke web systems focused on high-intent lead generation, technical SEO optimization, and brand authority. Built with a modular React frontend, Tailwind styling, and smooth GSAP micro-interactions, the site incorporates structured schema markup, high-conversion appointment booking funnels, and performance-tuned asset delivery to turn organic search traffic into qualified client engagements.",
    "tags": [
      "React",
      "Tailwind CSS",
      "GSAP",
      "SEO Systems",
      "Digital Strategy",
      "Squarespace Circle"
    ],
    "img": "/projects/knapsack.jpg",
    "alt": "Knapsack web consulting platform preview",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "Web consulting and digital architecture platform focused on lead generation and technical SEO.",
        "deliverables": [
          "Modular React frontend with GSAP micro-interactions",
          "Structured schema markup and technical SEO setup",
          "Appointment booking and lead-capture funnels"
        ]
      },
      "productBoundary": {
        "inScope": "Public consulting platform, SEO structure, and client booking funnels.",
        "outOfScope": "Internal CRM billing and multi-tenant client portals."
      },
      "roleSummary": "Frontend & Web Engineer — engineered the modular React UI, GSAP animations, and technical SEO architecture.",
      "challenges": [
        "Balancing rich GSAP motion with fast initial page loads and Core Web Vitals.",
        "Structuring semantic markup for clean organic search indexing."
      ]
    }
  },
  {
    "num": "10 - ENTERPRISE CLIENT // ENYATA",
    "badge": null,
    "title": "Enyata Software Engineering",
    "desc": "Enterprise product engineering platform built during tenure as frontend engineer at Enyata, one of Nigeria's premier bespoke software development organizations. The platform showcases enterprise-scale client engineering spanning artificial intelligence, decentralized blockchain applications, and cloud-native infrastructure. Engineered with Next.js, React, Tailwind CSS, and Framer Motion micro-interactions, the solution delivers interactive capability breakdowns, talent showcase portals, and case study journeys optimized to accelerate high-ticket enterprise client acquisitions.",
    "tags": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Enterprise AI",
      "Cloud Systems"
    ],
    "img": "/projects/enyata.jpg",
    "alt": "Enyata custom software engineering platform preview",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "Enterprise product engineering platform showcasing AI, blockchain, and cloud-native capabilities.",
        "deliverables": [
          "Interactive capability breakdowns and case study journeys",
          "Talent showcase portals and enterprise inquiry flows",
          "Next.js + Framer Motion frontend architecture"
        ]
      },
      "productBoundary": {
        "inScope": "Enterprise marketing platform, capability showcases, and lead-generation flows.",
        "outOfScope": "Internal HR applicant tracking and project delivery tooling."
      },
      "roleSummary": "Frontend Engineer — built interactive Next.js and Framer Motion interfaces for enterprise capability showcases.",
      "challenges": [
        "Presenting complex technical capabilities clearly for enterprise decision-makers.",
        "Keeping page transitions fluid across media-heavy case study sections."
      ]
    }
  },
  {
    "num": "11 - PROPTECH PLATFORM // HUTBAY",
    "badge": null,
    "title": "HutBay Real Estate Marketplace",
    "desc": "A full-scale real estate search marketplace connecting prospective home buyers, tenants, and institutional investors with verified properties across major Nigerian commercial centers including Lagos, Abuja, Port Harcourt, and Ibadan. The application features multi-criteria geolocation filtering (for sale, lease, shortlet, land), verified realtor credentialing badge tiers, and real-time inquiry management backed by Firebase and reactive React state architecture, accompanied by fluid GSAP animation feedback for mobile property browsing.",
    "tags": [
      "React",
      "Firebase",
      "Tailwind CSS",
      "GSAP",
      "Proptech",
      "Real-Time Search"
    ],
    "img": "/projects/hutbay.jpg",
    "alt": "HutBay real estate property search marketplace preview",
    "featured": false,
    "caseStudy": {
      "mvpScope": {
        "summary": "Real estate search marketplace connecting buyers, tenants, and investors with verified listings across Nigeria.",
        "deliverables": [
          "Multi-criteria geolocation and property-type filtering",
          "Verified realtor credentialing badges",
          "Real-time inquiry management backed by Firebase"
        ]
      },
      "productBoundary": {
        "inScope": "Property discovery, geolocation filtering, realtor verification badges, and inquiry flows.",
        "outOfScope": "Mortgage underwriting and legal title transfer processing."
      },
      "roleSummary": "Frontend & Integration Engineer — built reactive search filtering, Firebase inquiry flows, and GSAP mobile interactions.",
      "challenges": [
        "Keeping multi-criteria search filters responsive across large property datasets.",
        "Delivering smooth mobile browsing transitions alongside real-time Firebase updates."
      ]
    }
  }
]

export default function SelectedWorkSection() {
  const [visibleCount, setVisibleCount] = useState(3)
  const [selectedCaseStudy, setSelectedProject] = useState(null)

  const getNextStep = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return 4 // Mobile: maximum of 4 on subsequent shows
    }
    return 6 // Desktop: maximum of 6 on subsequent shows
  }

  const handleLoadMore = () => {
    const step = getNextStep()
    setVisibleCount((prev) => Math.min(prev + step, PROJECTS.length))
  }

  const handleExpandToggle = () => {
    if (visibleCount >= PROJECTS.length) {
      setVisibleCount(3)
      smoothScrollTo('#work', 70, 0.8)
    } else {
      setVisibleCount(PROJECTS.length)
    }
  }

  const visibleProjects = PROJECTS.slice(0, visibleCount)

  return (
    <section className="py-16 md:py-20 border-b border-[#181c24] dot-matrix-grid -mx-4 sm:-mx-6 px-4 sm:px-6 relative" id="work">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
        <div className="lg:col-span-4">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-3">/SELECTED_WORK</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.1] font-sans">
            A few systems<br />I’ve made<br />useful.
          </h2>
        </div>
        <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5 font-mono">
          <div>
            <span className="text-[10px] text-neutral-500 uppercase tracking-wider block mb-1">/FILTER_BY_STACK</span>
            <span className="text-[11px] text-neutral-400">
              Showing {visibleProjects.length} of {PROJECTS.length} systems
            </span>
          </div>
          <div className="flex items-end gap-3">
            <button
              onClick={handleExpandToggle}
              className="px-3.5 py-1.5 rounded-none bg-[#090b0e] border border-[#2b3a24] text-[#bbf451] text-[10px] font-mono tracking-wider font-semibold uppercase hover:bg-[#121811] hover:border-[#bbf451] transition-all cursor-pointer"
            >
              {visibleCount >= PROJECTS.length ? 'COLLAPSE TO 3' : 'EXPAND ALL'}
            </button>
            <div>
              <span className="text-[9px] text-neutral-500 uppercase tracking-wider block mb-1 font-mono">TECHNOLOGY</span>
              <div className="relative">
                <button className="px-3 py-1.5 rounded-none bg-[#0b0c10] border border-[#1e232d] text-neutral-300 text-[11px] font-mono flex items-center justify-between gap-5 min-w-[170px] hover:border-neutral-500 transition-colors">
                  <span>All technologies</span>
                  <span className="text-[8px] text-neutral-400">▼</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-10">
        {visibleProjects.map((c) => {
          const borderClass = c.featured
            ? 'border-[#bbf451] shadow-[0_0_25px_rgba(187,244,81,0.06)]'
            : 'border-white/10 hover:border-white/20 transition-all'

          return (
            <article
              key={c.title}
              className={`bg-[#090a0d] border ${borderClass} rounded-none p-5 sm:p-7 relative`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 bg-[#121316] border border-[#27272a] rounded-none overflow-hidden relative group">
                  {c.img ? (
                    <img
                      alt={c.alt}
                      className="w-full h-full object-cover object-top min-h-[360px] lg:min-h-[400px] group-hover:scale-105 transition-transform duration-500"
                      src={c.img}
                    />
                  ) : (
                    <div className="w-full h-full min-h-[320px] lg:min-h-[400px] p-6 sm:p-8 flex flex-col justify-between bg-[#0b0d11] relative">
                      <div className="flex items-center justify-between gap-3 border-b border-[#1b2029] pb-4 font-mono text-[10px]">
                        <span className="text-neutral-400 uppercase tracking-widest">
                          {c.category}
                        </span>
                        <span className="px-2 py-0.5 border border-[#bbf451]/40 text-[#bbf451] uppercase tracking-widest">
                          {c.arrangement}
                        </span>
                      </div>
                      <div className="py-8">
                        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">
                          PRODUCT REFERENCE
                        </span>
                        <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans mb-3">
                          {c.title}
                        </div>
                        <div className="text-xs font-mono text-[#bbf451]">
                          {c.role} · {c.arrangement}
                        </div>
                      </div>
                      <div className="flex items-center justify-between border-t border-[#1b2029] pt-4 font-mono text-[11px] text-neutral-400">
                        <span className="truncate">{c.url?.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                        <span className="text-[#bbf451] shrink-0">↗</span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="lg:col-span-5 flex flex-col justify-between h-full pt-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3 font-mono text-[9px]">
                      <span className="text-[#bbf451] tracking-wider uppercase font-medium">
                        {c.num}
                      </span>
                      {c.badge && (
                        <span className="border border-[#bbf451] text-[#bbf451] px-2 py-0.5 rounded-none text-[8px] uppercase tracking-widest font-semibold">
                          {c.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 font-sans leading-none">
                      {c.title}
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-[13px] leading-relaxed mb-5 font-sans">
                      {c.desc}
                    </p>
                    {(c.role || c.category || c.arrangement) && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-5 text-[11px] font-mono text-neutral-300 border-l-2 border-[#bbf451]/60 pl-3">
                        {c.role && <span>{c.role}</span>}
                        {c.category && <span className="text-neutral-500">· {c.category}</span>}
                        {c.arrangement && <span className="text-[#bbf451]">· {c.arrangement}</span>}
                      </div>
                    )}
                    {c.contributions && c.contributions.length > 0 && (
                      <div className="mb-5">
                        <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">
                          KEY CONTRIBUTIONS
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono text-neutral-300">
                          {c.contributions.map((item) => (
                            <div key={item} className="flex items-start gap-1.5">
                              <span className="text-[#bbf451]">+</span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5 mb-7 text-[10px] font-mono">
                      {c.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-none bg-[#111318] text-neutral-300 border border-[#202530]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 pt-3 border-t border-[#181d27] font-mono text-xs">
                    <div className="flex items-center space-x-5 text-neutral-300">
                      <a
                        className="hover:text-[#bbf451] flex items-center gap-1 transition-colors"
                        href={c.url || '#'}
                        {...(c.url ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {c.urlLabel || 'View project'} ↗
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(c)}
                        className="hover:text-white flex items-center gap-1 text-neutral-400 transition-colors cursor-pointer"
                      >
                        Case study ↗
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )
        })}

        {/* Pagination & Load More Controls */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-5 border-t border-[#181d27] font-mono">
          <div className="text-xs text-neutral-400 flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                visibleCount < PROJECTS.length ? 'bg-[#bbf451] animate-pulse' : 'bg-[#bbf451]'
              } shadow-[0_0_8px_#bbf451]`}
            />
            <span className="tracking-wider text-[11px]">
              {visibleCount < PROJECTS.length
                ? `SHOWING ${visibleProjects.length} OF ${PROJECTS.length} SYSTEMS`
                : `ALL ${PROJECTS.length} SYSTEMS DISPLAYED`}
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {visibleCount < PROJECTS.length ? (
              <>
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="flex-1 sm:flex-none px-6 py-3 bg-[#bbf451] text-black font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#a3e635] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#bbf451]/10"
                >
                  <span>LOAD MORE WORK</span>
                  <span className="text-sm font-sans">↓</span>
                </button>
                <button
                  type="button"
                  onClick={handleExpandToggle}
                  className="px-5 py-3 border border-[#212733] bg-[#0c0e12] text-neutral-300 hover:text-white hover:border-[#bbf451]/50 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
                >
                  SHOW ALL ({PROJECTS.length})
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleExpandToggle}
                className="px-6 py-3 border border-[#212733] bg-[#0c0e12] text-[#bbf451] hover:bg-[#bbf451] hover:text-black text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
              >
                <span>COLLAPSE TO 3</span>
                <span className="text-sm font-sans">↑</span>
              </button>
            )}
          </div>
        </div>
      </div>
      <CaseStudyDrawer
        project={selectedCaseStudy}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
