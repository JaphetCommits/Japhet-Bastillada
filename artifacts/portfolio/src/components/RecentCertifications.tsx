import { motion } from "framer-motion";

const certs = [
  { name: "Huawei Developer Expert", org: "Huawei", icon: "★" },
  { name: "Generative AI Leader", org: "Google", icon: "◈" },
  { name: "Software Engineering", org: "TechZone", icon: "⬡" },
];

export default function RecentCertifications() {
  return (
    <section className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Recent Certifications</h2>
        <a href="#" className="view-all-link">
          View All
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
      <div className="space-y-3.5">
        {certs.map((cert, i) => (
          <motion.div
            key={cert.name}
            className="flex items-center gap-3.5 cursor-default p-2 transition-all hover:bg-black/3 dark:hover:bg-white/3"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            whileHover={{ x: 4 }}
          >
            <div
              className="cert-icon text-black/60 dark:text-white/60 font-bold text-[13px]"
              style={{ 
                filter: "none",
                background: "rgba(0, 0, 0, 0.04)",
                border: "1px solid rgba(0, 0, 0, 0.08)"
              }}
            >
              {cert.icon}
            </div>
            <div>
              <p className="text-[13px] font-medium text-black dark:text-white">{cert.name}</p>
              <p className="text-[11px] text-black/40 dark:text-white/40">{cert.org}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
