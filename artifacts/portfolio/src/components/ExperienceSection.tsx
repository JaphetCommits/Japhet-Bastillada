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
      <div className="flex flex-col gap-1">
        {experience.map((item, i) => (
          <div key={i} className="exp-row group">
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold leading-snug exp-row-title">
                {item.role}
              </p>
              <p className="text-[11px] mt-0.5 leading-tight exp-row-sub">
                {item.company}
              </p>
            </div>
            <span className="text-[10px] flex-shrink-0 font-mono exp-row-year">{item.year}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
