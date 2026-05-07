const categories = [
  {
    name: "Frontend",
    skills: [
      { name: "Python", icon: "🐍" },
      { name: "Vue.js", icon: "💚" },
      { name: "React", icon: "⚛️" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Python", icon: "🐍" },
      { name: "JavaScript", icon: "⚡" },
      { name: "C#", icon: "🔷" },
      { name: "Node.js", icon: "🟢" },
      { name: "Go", icon: "🔵" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", icon: "🔀" },
      { name: "Firebase", icon: "🔥" },
      { name: "JavaScript", icon: "⚡" },
    ],
  },
];

export default function TechStackSection() {
  return (
    <section className="p-5">
      <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#888]">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
        TechStack
      </h2>

      <div className="space-y-4">
        {categories.map((cat) => (
          <div key={cat.name}>
            <p className="text-xs font-medium text-[#666] mb-2">{cat.name}</p>
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-1 text-xs text-[#bbb] bg-[#2e2e2e] border border-[#3a3a3a] px-2.5 py-1 rounded-md"
                >
                  <span>{tech.icon}</span>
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
