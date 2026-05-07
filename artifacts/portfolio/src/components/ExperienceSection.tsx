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
    <section className="p-4">
      <h2 className="section-title mb-4">Experience</h2>
      <div className="relative">
        <div className="absolute left-[7px] top-0 bottom-0 w-px bg-[#2a2a2a]" />
        <div className="flex flex-col">
          {experience.map((item, i) => {
            const isOpen = expanded === i;
            return (
              <motion.div
                key={i}
                className="exp-row group flex flex-col border-b border-[#1c1c1c] last:border-0 cursor-pointer"
                onClick={() => setExpanded(isOpen ? null : i)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
              >
                <div className="flex items-start gap-3 py-2.5">
                  <div className="exp-ladder-box flex-shrink-0 mt-[3px]" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-[#e0e0e0] leading-snug">{item.role}</p>
                    <p className="text-[11px] text-[#777] mt-0.5 leading-tight">{item.company}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0 mt-0.5">
                    <span className="text-[10px] text-[#666] font-mono">{item.year}</span>
                    <motion.svg
                      width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5"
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
                      <p className="text-[11px] text-[#999] leading-relaxed pb-3 pl-[23px] pr-1">
                        {item.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
