const projects = [
  {
    name: "TimeGym",
    desc: "RFID-based gym management system",
    url: "timegym.app",
    tag: "rfid · web",
  },
  {
    name: "Kodigo",
    desc: "Brand identity & design studio",
    url: "kodigo.studio",
    tag: "design · brand",
  },
  {
    name: "DevHub PH",
    desc: "Developer community platform for Filipino devs",
    url: "devhub.ph",
    tag: "community · web",
  },
  {
    name: "AI Scheduler",
    desc: "AI-powered academic schedule optimizer",
    url: "aischeduler.app",
    tag: "ai · productivity",
  },
];

export default function RecentProjects() {
  return (
    <section className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Recent Projects</h2>
        <a href="#" className="view-all-link">
          View All
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {projects.map((proj) => (
          <a key={proj.name} href="#" className="project-card">
            <h3 className="text-[13px] font-semibold text-[#ccc] mb-1">{proj.name}</h3>
            <p className="text-[11px] text-[#555] leading-relaxed mb-2">{proj.desc}</p>
            <span className="text-[10px] text-[#3a3a3a] font-mono">{proj.url}</span>
            <div className="mt-2">
              <span
                className="text-[10px] text-[#444] px-2 py-0.5"
                style={{ background: "#1a1a1a", border: "1px solid #252525" }}
              >
                {proj.tag}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
