import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const experience = [
  {
    role: "Co-Founder and CEO",
    company: "Dayong",
    year: "2026",
    detail: "A Digital bayanihan for farmers that allows farmers can source formal financial supports.",
    type: "work"
  },
  {
    role: "Lead UI/UX Designer",
    company: "ACLC-SC",
    year: "2026",
    detail: "Leading and UI/UX Design Team to architect, design and develope our  official student organization website.",
    type: "work"
  },
  {
    role: "Co-Founder and CEO",
    company: "Dayong",
    year: "2026",
    detail: "A Digital bayanihan for farmers that allows farmers can source formal financial supports.",
    type: "work"
  },
  {
    role: "Lead UI/UX Designer",
    company: "ACLC-SC",
    year: "2026",
    detail: "Leading and UI/UX Design Team to architect, design and develope our  official student organization website.",
    type: "work"
  },
  {
    role: "Freelance Digital Designer & Video Editor",
    company: "Aperture Identity Studios",
    year: "2026",
    detail: "Delivering high-end video production, UI/UX design via Figma, and digital branding assets for diverse client workloads.",
    type: "work"
  },
  {
    role: "Student Assistant",
    company: "Sidlak TBI",
    year: "2026",
    detail: "Assisted with tech operations, print management, and environmental graphics/signage design for the grand launching event.",
    type: "work"
  },
  {
    role: "Co-Founder & Lead Developer",
    company: "TimeGym (Startup Prototype)",
    year: "2025",
    detail: "Architecting a gym monitoring system featuring RFID/QR-based check-ins, custom Python backend APIs, and flexible time-based membership logic.",
    type: "project"
  },
  {
    role: "BS Computer Science Student",
    company: "University / College",
    year: "2025",
    detail: "Began first year of studies specializing in core software systems, system logic, and building full-stack applications with the MEVN stack.",
    type: "education"
  },
  {
    role: "Freelance Multimedia Designer",
    company: "Self-Employed",
    year: "2024",
    detail: "Managed independent client contracts, creating vector assets using CorelDRAW/Illustrator and executing advanced video editing workflows.",
    type: "work"
  },
  {
    role: "Freelance Multimedia Designer",
    company: "Self-Employed",
    year: "2023",
    detail: "Expanded freelance services to include UI/UX wireframing in Figma alongside traditional graphic design and digital assets production.",
    type: "work"
  },
  {
    role: "Freelance Multimedia Designer",
    company: "Self-Employed",
    year: "2022",
    detail: "Handled digital branding packages and promotional video editing for small businesses and independent clients.",
    type: "work"
  },
  {
    role: "Freelance Multimedia Designer",
    company: "Self-Employed",
    year: "2021",
    detail: "Began managing independent client contracts, focusing on digital illustration, basic image manipulation, and video assembly.",
    type: "work"
  },
  {
    role: "Self-Taught Developer & Designer",
    company: "Early Beginnings",
    year: "2020",
    detail: "Began diving into digital design (Photoshop, Illustrator) and wrote my first lines of code, sparking a passion for software automation.",
    type: "milestone"
  }
];

export default function ExperienceSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="p-4 sm:p-5">
      <h2 className="section-title mb-5">Experience</h2>
      <div className="flex flex-col">
        {experience.map((item, i) => {
          const isOpen = expanded === i;
          const isLast = i === experience.length - 1;
          return (
            <motion.div
              key={i}
              className="exp-row group flex cursor-pointer"
              onClick={() => setExpanded(isOpen ? null : i)}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
            >
              {/* Timeline column - marker with centered line */}
              <div className="flex flex-col items-center mr-4">
                <div className="exp-ladder-box flex-shrink-0" />
                {!isLast && <div className="w-px flex-1 bg-black/10 dark:bg-white/10 min-h-[5px]" />}
              </div>

              {/* Content column */}
              <div className="flex-1 min-w-0 pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[12px] font-semibold text-black dark:text-white leading-snug">{item.role}</p>
                    <p className="text-[11px] text-black/40 dark:text-white/40 mt-0.5 leading-tight">{item.company}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] text-black/30 dark:text-white/30 font-mono">{item.year}</span>
                    <motion.svg
                      width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      className="text-black/30 dark:text-white/30"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </motion.svg>
                  </div>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-[11px] text-black/50 dark:text-white/50 leading-relaxed pt-2">
                        {item.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
