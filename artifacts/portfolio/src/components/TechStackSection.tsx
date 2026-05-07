const categories = [
  {
    name: "Frontend",
    skills: ["JavaScript", "TypeScript", "React", "Vue.js", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: ["Python", "JavaScript", "C#", "Node.js", "Go"],
  },
  {
    name: "DevOps & Cloud",
    skills: ["AWS", "Docker", "Git", "Firebase"],
  },
];

export default function TechStackSection() {
  return (
    <section className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Tech Stack</h2>
        <a href="#" className="view-all-link">
          View All
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>

      <div className="space-y-4">
        {categories.map((cat) => (
          <div key={cat.name}>
            <p className="text-[11px] font-medium text-[#444] mb-2 uppercase tracking-wide">{cat.name}</p>
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((name) => (
                <span
                  key={name}
                  className="inline-flex items-center text-[11px] font-medium px-2.5 py-1 text-[#999]"
                  style={{
                    background: "linear-gradient(135deg, #242424, #181818)",
                    border: "1px solid #2e2e2e",
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
