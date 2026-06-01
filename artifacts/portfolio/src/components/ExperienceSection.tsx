import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const experience = [
  {
    role: "AI Engineer",
    company: "Standard Chartered",
    year: "2025",
    detail: "Led the development of internal AI tooling and automation pipelines, reducing manual processes by 60% across engineering teams.",
  },
  {
    role: "AI Ops Engineer",
    company: "Centre of Excellence for GenAI, Cambridge",
    year: "2025",
    detail: "Managed deployment and monitoring of large language model infrastructure for government-facing AI applications.",
  },
  {
    role: "Senior Full-Stack Developer",
    company: "Core Technology, Cambridge",
    year: "2024",
    detail: "Built scalable web platforms using React and Node.js, serving over 50,000 active users across the UK and Southeast Asia.",
  },
  {
    role: "Software Engineering Lead",
    company: "PocketDevs",
    year: "2022",
    detail: "Led a team of 6 engineers, mentored junior developers, and established code review practices that cut bug rates by 40%.",
  },
  {
    role: "Lead Application Developer",
    company: "Bluewind Asia",
    year: "2021",
    detail: "Architected and delivered enterprise-grade mobile and web applications for logistics and supply chain clients.",
  },
  {
    role: "Software Engineer",
    company: "GCM",
    year: "2020",
    detail: "Developed internal management systems and data dashboards used across multiple business units.",
  },
  {
    role: "BS Information Technology",
    company: "University of San Carlos",
    year: "2019",
    detail: "Graduated with honors. Thesis focused on RFID-based attendance systems for educational institutions.",
  },
  {
    role: "Hello World!",
    company: "Wrote my first line of code",
    year: "2015",
    detail: "Started learning programming at age 13. Built a simple calculator in Python and never looked back.",
  },
];

export default function ExperienceSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="p-5">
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
                {!isLast && <div className="w-px flex-1 bg-white/10 min-h-[20px]" />}
              </div>

              {/* Content column */}
              <div className="flex-1 min-w-0 pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[12px] font-semibold text-white leading-snug">{item.role}</p>
                    <p className="text-[11px] text-white/40 mt-0.5 leading-tight">{item.company}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] text-white/30 font-mono">{item.year}</span>
                    <motion.svg
                      width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      className="text-white/30"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <path d="M6 9l6 6 6-6"/>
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
                      <p className="text-[11px] text-white/50 leading-relaxed pt-2">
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
