const experience = [
  { role: "AI Engineer", company: "Standard Chartered", year: "2025", active: true },
  { role: "AI Ops Engineer", company: "Centre of Excellence for GenAI, Cambridge", year: "2025", active: true },
  { role: "Senior Full-Stack Developer", company: "Core Technology, Cambridge", year: "2024", active: false },
  { role: "Software Engineering Lead", company: "PocketDevs", year: "2022", active: false },
  { role: "Lead Application Developer", company: "Bluewind Asia", year: "2021", active: false },
  { role: "Software Engineer", company: "GCM", year: "2020", active: false },
  { role: "BS Information Technology", company: "University of San Carlos", year: "2019", active: false },
  { role: "Hello World!", company: "Wrote my first line of code", year: "2015", active: false },
];

export default function ExperienceSection() {
  return (
    <section className="p-4">
      <h2 className="section-title mb-4">Experience</h2>
      <div className="relative">
        {/* vertical ladder line */}
        <div className="absolute left-[7px] top-0 bottom-0 w-px bg-[#2a2a2a]" />

        <div className="flex flex-col">
          {experience.map((item, i) => (
            <div key={i} className="exp-row group flex items-start gap-3 py-2.5 border-b border-[#1c1c1c] last:border-0">
              {/* small square box on the ladder */}
              <div className="exp-ladder-box flex-shrink-0 mt-[3px]" />

              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-[#ccc] leading-snug">{item.role}</p>
                <p className="text-[11px] text-[#444] mt-0.5 leading-tight">{item.company}</p>
              </div>
              <span className="text-[10px] text-[#333] flex-shrink-0 mt-0.5 font-mono">{item.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
