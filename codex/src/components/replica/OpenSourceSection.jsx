export default function OpenSourceSection() {
  return (
    <section className="py-20 border-b border-[#181c24]" id="open-source">
  {/* Header */}
  <div className="pb-8 border-b border-[#181d27] mb-12">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">/OPEN_SOURCE</span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-sans">Built in the open, with intent.</h2>
      </div>
      <a className="text-xs font-mono text-neutral-400 hover:text-white flex items-center gap-1 transition-colors self-start sm:self-end pb-1" href="https://github.com/Code-X65" rel="noopener noreferrer" target="_blank">
        View activity ↗
      </a>
    </div>
  </div>

  {/* 3 Metric / Philosophy Columns (01, 02, 03) */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-16">
    {/* Col 1 */}
    <div className="flex flex-col justify-between min-h-[220px]">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-6 h-6 border border-[#2e432a] bg-[#111612] flex items-center justify-center text-[#bbf451] text-xs font-mono rounded-none">
            ✓
          </div>
          <span className="text-[11px] font-mono text-neutral-600">01</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-3 font-sans tracking-tight">API ergonomics</h3>
        <p className="text-xs text-neutral-400 leading-relaxed font-sans mb-3">
          Typed, documented, and predictable
        </p>
        <p className="text-xs text-neutral-400 leading-relaxed font-sans">
          Interfaces for teams that need to move with confidence.
        </p>
      </div>
      <div className="pt-6 font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
        1 MERGED CONTRIBUTIONS
      </div>
    </div>

    {/* Col 2 */}
    <div className="flex flex-col justify-between min-h-[220px]">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-6 h-6 border border-[#2e432a] bg-[#111612] flex items-center justify-center text-[#bbf451] text-xs font-mono rounded-none">
            ✓
          </div>
          <span className="text-[11px] font-mono text-neutral-600">02</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-3 font-sans tracking-tight">Tooling that stays out of the way</h3>
        <p className="text-xs text-neutral-400 leading-relaxed font-sans mb-3">
          Small developer utilities that remove friction
        </p>
        <p className="text-xs text-neutral-400 leading-relaxed font-sans">
          from daily work without adding ceremony.
        </p>
      </div>
      <div className="pt-6 font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
        3 MAINTAINED PACKAGES
      </div>
    </div>

    {/* Col 3 with vertical divider border on left */}
    <div className="flex flex-col justify-between min-h-[220px] md:border-l md:border-[#181d27] md:pl-8 lg:pl-12">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-6 h-6 border border-[#2e432a] bg-[#111612] flex items-center justify-center text-[#bbf451] text-xs font-mono rounded-none">
            ✓
          </div>
          <span className="text-[11px] font-mono text-neutral-600">03</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-3 font-sans tracking-tight">Useful technical notes</h3>
        <p className="text-xs text-neutral-400 leading-relaxed font-sans mb-3">
          Writing about the practical edges of
        </p>
        <p className="text-xs text-neutral-400 leading-relaxed font-sans">
          interfaces, APIs, release workflows, and systems thinking.
        </p>
      </div>
      <div className="pt-6 font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
        10+ PUBLISHED NOTES
      </div>
    </div>
  </div>
</section>
  )
}
