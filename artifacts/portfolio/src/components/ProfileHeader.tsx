export default function ProfileHeader() {
  return (
    <div className="relative p-5">
      <div className="flex items-start gap-4">
        <div className="w-[72px] h-[72px] overflow-hidden flex-shrink-0 border border-[#3a3a3a]">
          <img
            src="https://i.pravatar.cc/200?img=11"
            alt="Japhet Bastillada"
            className="w-full h-full object-cover grayscale"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h1 className="text-base font-bold text-[#ebebeb] leading-tight">Japhet Bastillada</h1>
            <span
              className="w-[14px] h-[14px] flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #4d4d4d, #222222)", border: "1px solid #555" }}
            >
              <svg width="7" height="7" viewBox="0 0 10 10" fill="none">
                <path d="M2 5l2.5 2.5L8 3" stroke="#ccc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </div>

          <p className="text-[11px] text-[#666] flex items-center gap-1 mb-2">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            Catamba, Misamis Occidental
          </p>

          <div className="flex flex-wrap items-center gap-1.5 mb-3">
            <span className="gradient-tag">AI</span>
            <span className="text-[#333] text-xs">|</span>
            <span className="gradient-tag">Software Engineer</span>
            <span className="text-[#333] text-xs">|</span>
            <span className="gradient-tag">Content Creator</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              {
                label: "Schedule a Call",
                icon: (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="0"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                ),
              },
              {
                label: "Send Email",
                icon: (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                ),
              },
              {
                label: "Read my blog",
                icon: (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                  </svg>
                ),
                arrow: true,
              },
            ].map((btn) => (
              <a
                key={btn.label}
                href="#"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#aaa] px-3 py-1.5 transition-colors hover:text-[#ddd]"
                style={{ background: "linear-gradient(135deg, #2a2a2a, #1a1a1a)", border: "1px solid #333" }}
              >
                {btn.icon}
                {btn.label}
                {btn.arrow && (
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
