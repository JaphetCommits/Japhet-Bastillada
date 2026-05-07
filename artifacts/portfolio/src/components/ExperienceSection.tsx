const experience = [
  { role: "Software Engineer", period: "2024-Present" },
  { role: "Backend Developer", period: "2023-2024" },
  { role: "Frontend Developer", period: "2023" },
  { role: "Software Engineer", period: "2022-2023" },
  { role: "Software Engineer", period: "2022" },
  { role: "Software Engineer", period: "2021-2022" },
  { role: "Software Engineer", period: "2021" },
];

export default function ExperienceSection() {
  return (
    <section className="p-4">
      <div>
        {experience.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-3 border-b border-[#2e2e2e] last:border-0"
          >
            <div className="mt-1.5 flex-shrink-0">
              <div className="w-2 h-2 rounded-full bg-[#555]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#ddd] leading-snug">{item.role}</p>
              <p className="text-xs text-[#666] mt-0.5">{item.period}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
