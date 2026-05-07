import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function ProfileHeader() {
  return (
    <div className="relative flex items-center gap-0 min-h-[140px] overflow-hidden">

      {/* ── Photo with edge blend ── */}
      <motion.div
        className="relative flex-shrink-0"
        style={{ width: 180, height: 180 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/profile.png"
          alt="Japhet Bastillada"
          className="w-full h-full object-cover object-top"
          style={{
            maskImage:
              "linear-gradient(to right, black 45%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
            maskComposite: "intersect",
            WebkitMaskImage:
              "linear-gradient(to right, black 45%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            filter: "grayscale(0.15) contrast(1.05)",
          }}
        />
      </motion.div>

      {/* ── Info ── */}
      <motion.div
        className="flex flex-col justify-center gap-0 pl-4 py-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Row 1 — name + badge + location */}
        <motion.div variants={item} className="flex items-center gap-2 flex-wrap mb-1">
          <h1 className="text-[17px] font-bold text-white leading-tight tracking-tight">
            Japhet Bastillada
          </h1>
          <span
            className="w-[15px] h-[15px] flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #4d4d4d, #1e1e1e)", border: "1px solid #666" }}
          >
            <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
              <path d="M2 5l2.5 2.5L8 3" stroke="#eee" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="text-[11px] text-[#777] flex items-center gap-1">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            Catamba, Misamis Occidental
          </span>
        </motion.div>

        {/* Row 2 — roles + achievement */}
        <motion.div variants={item} className="flex items-center gap-2 flex-wrap mb-3">
          {["AI", "Software Engineer", "Content Creator"].map((tag, i) => (
            <span key={tag} className="flex items-center gap-2">
              {i > 0 && <span className="text-[#3a3a3a] text-sm">{"  \\  "}</span>}
              <span className="text-[12px] font-medium text-[#bbb]">{tag}</span>
            </span>
          ))}
          <span className="text-[#3a3a3a] text-sm mx-0.5">{"  \\  "}</span>
          <motion.span
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#ccc] px-2.5 py-1"
            style={{ background: "linear-gradient(135deg, #2a2a2a, #111)", border: "1px solid #3a3a3a" }}
            whileHover={{ scale: 1.03 }}
          >
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            DICT OpenGov Hackathon 2025 Champion
          </motion.span>
        </motion.div>

        {/* Row 3 — action buttons */}
        <motion.div variants={item} className="flex flex-wrap gap-2">
          {[
            {
              label: "Schedule a Call",
              icon: <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="0"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
              arrow: true,
            },
            {
              label: "Send Email",
              icon: <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
            },
            {
              label: "Read my blog",
              icon: <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
              arrow: true,
            },
          ].map((btn) => (
            <motion.a
              key={btn.label}
              href="#"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#bbb] px-3 py-1.5 transition-colors hover:text-white"
              style={{ background: "linear-gradient(135deg, #222, #141414)", border: "1px solid #2e2e2e" }}
              whileHover={{ scale: 1.03, borderColor: "#555" }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              {btn.icon}
              {btn.label}
              {btn.arrow && (
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              )}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
