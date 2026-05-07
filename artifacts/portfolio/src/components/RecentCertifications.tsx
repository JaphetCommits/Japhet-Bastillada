const certs = [
  { name: "Huawei Developer Expert", org: "Huawei", icon: "★" },
  { name: "Generative AI Leader", org: "Google", icon: "◈" },
  { name: "Software Engineering", org: "TechZone", icon: "⬡" },
];

export default function RecentCertifications() {
  return (
    <section className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Recent Certifications</h2>
        <a href="#" className="view-all-link">
          View All
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>

      <div className="space-y-3">
        {certs.map((cert) => (
          <div key={cert.name} className="flex items-center gap-3">
            <div
              className="cert-icon text-[#666] font-bold text-[13px]"
              style={{ filter: "none" }}
            >
              {cert.icon}
            </div>
            <div>
              <p className="text-[13px] font-medium text-[#ccc]">{cert.name}</p>
              <p className="text-[11px] text-[#444]">{cert.org}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
