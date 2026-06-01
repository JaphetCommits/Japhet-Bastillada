const bios = [
  "I'm a first-year Computer Science student and freelancer with a dual passion for software engineering and digital design. My journey is defined by a \"builder\" mindset—whether it's developing RFID-based systems like TimeGym or crafting brand identities through Kodigo.",
  "I've helped startups and local businesses grow and streamline their processes through software solutions. I've also built a community of developers, sharing knowledge and mentoring aspiring engineers in the region.",
  "Lately, I've been diving deeper into the world of artificial intelligence, focusing on integrating AI tools and techniques into modern applications. My work in this area includes developing AI-powered solutions and leveraging generative AI to optimize development workflows.",
];

export default function AboutSection() {
  return (
    <section className="p-5">
      <h2 className="section-title mb-5">About</h2>
      <div className="space-y-4">
        {bios.map((para, i) => (
          <p key={i} className="text-[13px] text-black/60 dark:text-white/60 leading-[1.8]">
            {para}
          </p>
        ))}
      </div>
    </section>
  );
}
