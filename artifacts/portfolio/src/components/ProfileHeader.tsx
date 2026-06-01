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
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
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
            filter: "grayscale(0.1) contrast(1.08) brightness(1.02)",
          }}
        />
      </motion.div>

      {/* ── Info ── */}
      <motion.div
        className="flex flex-col justify-center gap-0 pl-5 py-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Row 1 — name + badge + location */}
        <motion.div variants={item} className="flex items-center gap-2.5 flex-wrap mb-1.5">
          <h1 className="text-[18px] font-semibold text-white leading-tight tracking-tight">
            Japhet Bastillada
          </h1>
          <span
            className="w-[16px] h-[16px] flex items-center justify-center flex-shrink-0 rounded-[4px]"
            style={{ 
              background: "#ffffff", 
              boxShadow: "0 0 12px rgba(255, 255, 255, 0.3)"
            }}
          >
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
              <path d="M2 5l2.5 2.5L8 3" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="text-[11px] text-white/40 flex items-center gap-1.5 ml-1">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            Catamba, Misamis Occidental
          </span>
        </motion.div>

        {/* Row 2 — roles + achievement */}
        <motion.div variants={item} className="flex items-center gap-2 flex-wrap mb-4">
          {["AI", "Software Engineer", "Content Creator"].map((tag, i) => (
            <span key={tag} className="flex items-center gap-2">
              {i > 0 && <span className="text-white/15 text-sm font-light">/</span>}
              <span className="text-[12px] font-medium text-white/70">{tag}</span>
            </span>
          ))}
          <span className="text-white/15 text-sm font-light mx-1">/</span>
          <motion.span
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-black px-3 py-1 rounded-[6px]"
            style={{ 
              background: "#ffffff",
              boxShadow: "0 2px 12px rgba(255, 255, 255, 0.15)"
            }}
            whileHover={{ scale: 1.03, boxShadow: "0 4px 20px rgba(255, 255, 255, 0.25)" }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            DICT OpenGov Hackathon 2025 Champion
          </motion.span>
        </motion.div>

        {/* Row 3 — action buttons */}
        <motion.div variants={item} className="flex flex-wrap gap-2.5">
          {[
            {
              label: "Schedule a Call",
              icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
              arrow: true,
              primary: true,
            },
            {
              label: "Send Email",
              icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
            },
            {
              label: "Read my blog",
              icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
              arrow: true,
            },
          ].map((btn) => (
            <motion.a
              key={btn.label}
              href="#"
              className={`inline-flex items-center gap-2 text-[11px] font-medium px-4 py-2 rounded-[8px] transition-all ${
                btn.primary 
                  ? "text-black bg-white" 
                  : "text-white/70 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20"
              }`}
              style={btn.primary ? { boxShadow: "0 2px 16px rgba(255, 255, 255, 0.15)" } : {}}
              whileHover={{ 
                scale: 1.03, 
                ...(btn.primary && { boxShadow: "0 4px 24px rgba(255, 255, 255, 0.25)" })
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              {btn.icon}
              {btn.label}
              {btn.arrow && (
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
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
