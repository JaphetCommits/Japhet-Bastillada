const categories = [
  {
    name: "Frontend",
    skills: [
      { name: "JavaScript", color: "#F7DF1E", bg: "rgba(247,223,30,0.12)", border: "rgba(247,223,30,0.2)" },
      { name: "TypeScript", color: "#3178C6", bg: "rgba(49,120,198,0.12)", border: "rgba(49,120,198,0.2)" },
      { name: "React", color: "#61DAFB", bg: "rgba(97,218,251,0.10)", border: "rgba(97,218,251,0.2)" },
      { name: "Vue.js", color: "#42B883", bg: "rgba(66,184,131,0.10)", border: "rgba(66,184,131,0.2)" },
      { name: "Tailwind CSS", color: "#38BDF8", bg: "rgba(56,189,248,0.10)", border: "rgba(56,189,248,0.2)" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Python", color: "#3776AB", bg: "rgba(55,118,171,0.12)", border: "rgba(55,118,171,0.2)" },
      { name: "JavaScript", color: "#F7DF1E", bg: "rgba(247,223,30,0.12)", border: "rgba(247,223,30,0.2)" },
      { name: "C#", color: "#9B59B6", bg: "rgba(155,89,182,0.12)", border: "rgba(155,89,182,0.2)" },
      { name: "Node.js", color: "#339933", bg: "rgba(51,153,51,0.12)", border: "rgba(51,153,51,0.2)" },
      { name: "Go", color: "#00ACD7", bg: "rgba(0,172,215,0.10)", border: "rgba(0,172,215,0.2)" },
    ],
  },
  {
    name: "DevOps & Cloud",
    skills: [
      { name: "AWS", color: "#FF9900", bg: "rgba(255,153,0,0.12)", border: "rgba(255,153,0,0.2)" },
      { name: "Docker", color: "#2496ED", bg: "rgba(36,150,237,0.10)", border: "rgba(36,150,237,0.2)" },
      { name: "Git", color: "#F05032", bg: "rgba(240,80,50,0.12)", border: "rgba(240,80,50,0.2)" },
      { name: "Firebase", color: "#FFCA28", bg: "rgba(255,202,40,0.10)", border: "rgba(255,202,40,0.2)" },
    ],
  },
];

const icons: Record<string, string> = {
  JavaScript: "⚡",
  TypeScript: "🔷",
  React: "⚛️",
  "Vue.js": "💚",
  "Tailwind CSS": "🌊",
  Python: "🐍",
  "C#": "🔮",
  "Node.js": "🟢",
  Go: "🔵",
  AWS: "☁️",
  Docker: "🐳",
  Git: "🔀",
  Firebase: "🔥",
};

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
            <p className="text-[11px] font-medium text-[#555] mb-2 uppercase tracking-wide">{cat.name}</p>
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-md"
                  style={{
                    color: tech.color,
                    background: tech.bg,
                    border: `1px solid ${tech.border}`,
                  }}
                >
                  <span className="text-[10px]">{icons[tech.name] ?? "•"}</span>
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
