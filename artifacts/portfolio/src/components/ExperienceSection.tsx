const experience = [
  { role: "Software Engineer", company: "Standard Chartered", year: "2025", active: true },
  { role: "AI Ops Engineer", company: "Centre of Excellence for Govt.", year: "2024", active: true },
  { role: "Senior Full-Stack Developer", company: "Core Technology", year: "2024", active: false },
  { role: "Software Engineering Lead", company: "PocketDevs", year: "2023", active: false },
  { role: "Lead Application Developer", company: "Elevated Asia", year: "2023", active: false },
  { role: "Software Engineer", company: "GCM", year: "2020", active: false },
  { role: "BS Information Technology", company: "University of San Carlos", year: "2019", active: false },
  { role: "Code World", company: "Wrote my first line of code", year: "2015", active: false },
];

export default function ExperienceSection() {
  return (
    <section className="p-4">
      <h2 className="section-title mb-4">Experience</h2>
      <div>
        {experience.map((item, i) => (
          <div key={i} className="flex items-start gap-2.5 py-2.5 border-b border-[#1e1e1e] last:border-0">
            <div className={`exp-dot mt-1.5 ${item.active ? "active" : ""}`} />
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-[#ddd] leading-snug">{item.role}</p>
              <p className="text-[11px] text-[#555] mt-0.5 leading-tight">{item.company}</p>
            </div>
            <span className="text-[10px] text-[#444] flex-shrink-0 mt-0.5 font-mono">{item.year}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
