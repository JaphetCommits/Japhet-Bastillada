const bios = [
  "I'm a Computer Science student and product-driven developer with a relentless builder mindset. As a co-founder and system architect behind Dayong (1st Runner-Up at TECHTOPIA PitchLab) and technical contributor at DOST Sidlak TBI, I specialize in taking systems from raw whiteboard concepts to production-ready platforms.",
  "My stack spans full-stack web engineering, database architecture, and digital media design. Lately, I focus heavily on applied artificial intelligence—integrating modern LLMs and generative AI pipelines into responsive interfaces to automate workflows and elevate user experiences."
];

export default function AboutSection() {
  return (
    <section className="p-4 sm:p-5">
      <h2 className="section-title mb-4 sm:mb-5">About</h2>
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
