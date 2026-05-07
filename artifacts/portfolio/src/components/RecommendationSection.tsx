import { useState } from "react";

const recommendations = [
  {
    name: "Chris Mosta",
    text: 'I am a first-year Computer Science student and freelancer with a dual passion for software engineering and digital design. My journey is defined by a "builder" mindset—whether it\'s developing RFID-based systems like TimeGym or crafting brand identities through Kodigo.',
  },
  {
    name: "Maria Santos",
    text: "Japhet is an exceptional developer who consistently delivers high-quality work. His attention to detail and ability to solve complex problems make him a truly valuable collaborator on any project.",
  },
  {
    name: "Rafael Cruz",
    text: "Working with Japhet has been a great experience. He brings creativity and technical expertise to every project he takes on, always going above and beyond expectations.",
  },
];

export default function RecommendationSection() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="p-5 flex flex-col h-full">
      <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#888]">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        Recommendation
      </h2>

      <div className="flex-1">
        <p className="text-sm font-semibold text-[#ddd] mb-2">{recommendations[current].name}</p>
        <p className="text-xs text-[#888] leading-relaxed">
          {recommendations[current].text}
        </p>
      </div>

      <div className="flex items-center gap-1.5 mt-4">
        {recommendations.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-200 ${
              i === current ? "w-4 bg-blue-500" : "w-1.5 bg-[#444]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
