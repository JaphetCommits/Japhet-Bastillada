import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    name: "TimeGym",
    desc: "RFID-based gym management system",
    url: "timegym.app",
    tag: "rfid · web",
    detail: "A full-stack gym management platform using RFID for member check-in, real-time attendance tracking, billing automation, and an admin dashboard built with React and Node.js.",
  },
  {
    name: "Kodigo",
    desc: "Brand identity & design studio",
    url: "kodigo.studio",
    tag: "design · brand",
    detail: "A creative agency platform showcasing brand identity work. Features a portfolio CMS, client intake forms, and a design system built from scratch.",
  },
  {
    name: "DevHub PH",
    desc: "Developer community platform for Filipino devs",
    url: "devhub.ph",
    tag: "community · web",
    detail: "A community hub connecting Filipino developers — job board, forums, events calendar, and mentorship matching, built with Vue.js and Firebase.",
  },
  {
    name: "AI Scheduler",
    desc: "AI-powered academic schedule optimizer",
    url: "aischeduler.app",
    tag: "ai · productivity",
    detail: "Uses LLM-based reasoning to auto-generate optimized class schedules for universities, resolving conflicts across faculty availability, room capacity, and course prerequisites.",
  },
];

export default function RecentProjects() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Recent Projects</h2>
        <a href="#" className="view-all-link">
          View All
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {projects.map((proj, i) => {
          const isOpen = active === i;
          return (
            <motion.div
              key={proj.name}
              className="project-card cursor-pointer"
              onClick={() => setActive(isOpen ? null : i)}
              whileHover={{ borderColor: "#555" }}
              whileTap={{ scale: 0.98 }}
              layout
              transition={{ layout: { duration: 0.25 } }}
            >
              <div className="flex items-start justify-between gap-1">
                <h3 className="text-[13px] font-semibold text-[#e8e8e8] mb-1">{proj.name}</h3>
                <motion.svg
                  width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5"
                  className="flex-shrink-0 mt-0.5"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <path d="M12 5v14M5 12h14"/>
                </motion.svg>
              </div>
              <p className="text-[11px] text-[#888] leading-relaxed mb-2">{proj.desc}</p>
              <span className="text-[10px] text-[#666] font-mono">{proj.url}</span>
              <div className="mt-2">
                <span className="text-[10px] text-[#777] px-2 py-0.5" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                  {proj.tag}
                </span>
              </div>
              <AnimatePresence>
                {isOpen && (
                  <motion.p
                    className="text-[11px] text-[#999] leading-relaxed mt-3 pt-3"
                    style={{ borderTop: "1px solid #2a2a2a" }}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    {proj.detail}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
