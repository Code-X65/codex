export default function CapabilitiesSection() {
  return (
    <section className="py-20 border-b border-brand-cardBorder/60" id="skills"><div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
  {/* Left Column: Heading, Description, Tech Icons */}
  <div className="lg:col-span-5 flex flex-col justify-between">
    <div>
      <span className="text-[11px] font-mono text-[#a1a7b4] uppercase tracking-widest block mb-4">/CAPABILITIES</span>
      <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight font-sans">
        The stack is just the starting point.
      </h2>
      <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-8 max-w-md font-sans">
        With 4+ years of full-stack and backend engineering experience, I use modern tools to solve complex business problems, ship scalable systems, and keep architectures maintainable.
      </p>
      {/* Tech Icons Row with border top */}
      <div className="border-t border-[#27272a] pt-6 flex items-center gap-8">
        {/* React / Next */}
        <div className="flex flex-col items-center gap-2">
          <svg className="w-6 h-6 text-neutral-400 fill-none stroke-current" strokeWidth="1.5" viewBox="0 0 24 24">
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(0 12 12)"></ellipse>
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"></ellipse>
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"></ellipse>
            <circle cx="12" cy="12" r="1.5" fill="currentColor"></circle>
          </svg>
          <span className="text-xs font-mono text-neutral-400">React / Next</span>
        </div>
        {/* Node / APIs */}
        <div className="flex flex-col items-center gap-2">
          <svg className="w-6 h-6 text-neutral-400 fill-none stroke-current" strokeWidth="1.75" viewBox="0 0 24 24">
            <path d="M8 7h8a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6z"></path>
            <path d="M8 11h8a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6z"></path>
          </svg>
          <span className="text-xs font-mono text-neutral-400">Node / APIs</span>
        </div>
        {/* SQL / DBs */}
        <div className="flex flex-col items-center gap-2">
          <svg className="w-6 h-6 text-neutral-400 fill-none stroke-current" strokeWidth="1.5" viewBox="0 0 24 24">
            <ellipse cx="12" cy="5" rx="8" ry="3"></ellipse>
            <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"></path>
            <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"></path>
          </svg>
          <span className="text-xs font-mono text-neutral-400">SQL / DBs</span>
        </div>
        {/* Python */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-6 h-6 flex items-center justify-center font-mono text-base font-semibold text-neutral-400">py</div>
          <span className="text-xs font-mono text-neutral-400">Python</span>
        </div>
      </div>
    </div>
  </div>

  {/* Right Column: Skills Progress Bars & Working Method Box */}
  <div className="lg:col-span-7 flex flex-col justify-between">
    {/* 6 Capability Bars in 2 Columns */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-8">
      {/* Item 1: TypeScript / JavaScript */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-sm font-semibold text-white">TypeScript / JavaScript</h4>
          <span className="text-xs font-mono text-[#bbf451]">94</span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block mb-2">PRIMARY LANGUAGES</span>
        <div className="w-full bg-[#1b2029] h-[2px]">
          <div className="bg-[#bbf451] h-full w-[94%]"></div>
        </div>
      </div>

      {/* Item 2: React / Next.js / React Native */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-sm font-semibold text-white">React / Next.js / React Native</h4>
          <span className="text-xs font-mono text-[#bbf451]">92</span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block mb-2">WEB &amp; MOBILE INTERFACES</span>
        <div className="w-full bg-[#1b2029] h-[2px]">
          <div className="bg-[#bbf451] h-full w-[92%]"></div>
        </div>
      </div>

      {/* Item 3: Node.js / Express / Fastify / PHP */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-sm font-semibold text-white">Node.js / Express / Fastify / PHP</h4>
          <span className="text-xs font-mono text-[#bbf451]">90</span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block mb-2">BACKEND &amp; RESTFUL APIS</span>
        <div className="w-full bg-[#1b2029] h-[2px]">
          <div className="bg-[#bbf451] h-full w-[90%]"></div>
        </div>
      </div>

      {/* Item 4: SQL & Database Modeling */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-sm font-semibold text-white">SQL &amp; Database Modeling</h4>
          <span className="text-xs font-mono text-[#bbf451]">88</span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block mb-2">RELATIONAL DATA &amp; CACHING</span>
        <div className="w-full bg-[#1b2029] h-[2px]">
          <div className="bg-[#bbf451] h-full w-[88%]"></div>
        </div>
      </div>

      {/* Item 5: System Design & Architecture */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-sm font-semibold text-white">System Design &amp; Architecture</h4>
          <span className="text-xs font-mono text-[#bbf451]">86</span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block mb-2">MULTI-TENANT &amp; SCALABILITY</span>
        <div className="w-full bg-[#1b2029] h-[2px]">
          <div className="bg-[#bbf451] h-full w-[86%]"></div>
        </div>
      </div>

      {/* Item 6: Python / FastAPI & Context Engineering */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-sm font-semibold text-white">Python / FastAPI &amp; Context Eng.</h4>
          <span className="text-xs font-mono text-[#bbf451]">82</span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-500 block mb-2">AI-ASSISTED DEV &amp; BACKEND</span>
        <div className="w-full bg-[#1b2029] h-[2px]">
          <div className="bg-[#bbf451] h-full w-[82%]"></div>
        </div>
      </div>
    </div>

    {/* Working Method Box matching reference */}
    <div className="border border-[#27272a] bg-[#0c0e12] p-5 font-mono">
      <span className="text-neutral-400 text-xs block uppercase tracking-wider mb-2 font-mono">/WORKING_METHOD</span>
      <p className="text-neutral-300 font-mono text-xs leading-relaxed">
        Build the thinnest version that tests the real assumption. Instrument it. Learn what needs to become durable.
      </p>
    </div>
  </div>
</div></section>
  )
}
