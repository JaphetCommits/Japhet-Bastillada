const bios = [
  'I am a first-year Computer Science student and freelancer with a dual passion for software engineering and digital design. My journey is defined by a "builder" mindset—whether it\'s developing RFID-based systems like TimeGym or crafting brand identities through Kodigo.',
  'I am a first-year Computer Science student and freelancer with a dual passion for software engineering and digital design. My journey is defined by a "builder" mindset—whether it\'s developing RFID-based systems like TimeGym or crafting brand identities through Kodigo.',
  'I am a first-year Computer Science student and freelancer with a dual passion for software engineering and digital design. My journey is defined by a "builder" mindset—whether it\'s developing RFID-based systems like TimeGym or crafting brand identities through Kodigo.',
];

export default function AboutSection() {
  return (
    <section className="p-5">
      <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#888]">
          <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 12h6M9 15h4"/>
        </svg>
        About
      </h2>
      <div className="space-y-3">
        {bios.map((para, i) => (
          <p key={i} className="text-sm text-[#aaa] leading-relaxed">
            {para}
          </p>
        ))}
      </div>
    </section>
  );
}
