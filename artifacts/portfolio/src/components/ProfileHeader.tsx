import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { useToast } from "@/hooks/use-toast";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function ProfileHeader() {
  const { toast } = useToast();
  
  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("mailto:")) {
      const email = href.replace("mailto:", "").split("?")[0];
      navigator.clipboard.writeText(email);
      toast({
        title: "Copied to clipboard",
        description: `${email} has been copied to your clipboard.`,
      });
    }
  };
  return (
    <div className="relative flex flex-col sm:flex-row items-center gap-3 sm:gap-4 min-h-[140px] overflow-hidden p-4 pt-6 sm:pt-4">
      
      {/* ── Photo with edge blend ── */}
      <motion.div
        className="relative flex-shrink-0 w-[104px] h-[104px] sm:w-[120px] sm:h-[120px]"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <img
          src="/profile.png"
          alt="Japhet Bastillada"
          className="w-full h-full object-cover object-top"
         
        />
      </motion.div>

      {/* ── Theme Toggle Button ── */}
      <div className="absolute top-2 right-2 z-10">
        <ThemeToggle />
      </div>

      {/* ── Info ── */}
      <motion.div
        className="flex-1 flex flex-col justify-center items-center sm:items-start text-center sm:text-left gap-0 pl-0 sm:pl-5 py-1 sm:py-4 sm:pr-12 w-full min-w-0"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Row 1 — name + badge */}
        <motion.div variants={item} className="flex items-center gap-2 mb-1">
          <h1 className="text-[20px] sm:text-[18px] font-semibold text-black dark:text-white leading-tight tracking-tight">
            Japhet Bastillada
          </h1>
          <span
            className="w-[16px] h-[16px] flex items-center justify-center flex-shrink-0"
            style={{ background: "#ffffff" }}
          >
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
              <path d="M2 5l2.5 2.5L8 3" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </motion.div>

        {/* Row 2 — location */}
        <motion.div variants={item} className="flex items-center gap-1.5 mb-2.5">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-black/40 dark:text-white/40">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span className="text-[11px] text-black/40 dark:text-white/40">Plaridel, Misamis Occidental</span>
        </motion.div>

        {/* Row 3 — roles + achievement */}
        <motion.div variants={item} className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 sm:flex-wrap mb-4">
          <div className="flex items-center flex-wrap justify-center sm:justify-start">
            {["AI", "Software Engineer", "Content Creator"].map((tag, i) => (
              <span key={tag} className="flex items-center">
                {i > 0 && <span className="text-black/30 dark:text-white/30 text-[12px] mx-2">\</span>}
                <span className="text-[12px] font-medium text-black/70 dark:text-white/70">{tag}</span>
              </span>
            ))}
          </div>
          <motion.span
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white px-3 py-1.5 sm:py-1 cursor-pointer max-w-full text-left leading-snug bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-sm border border-transparent"
            whileHover={{ 
              scale: 1.03,
              boxShadow: "0 6px 16px rgba(139, 92, 246, 0.3)"
            }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
             Techtopia Startup Pitching Competition 2026 1st Runner Up
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </motion.span>
        </motion.div>

        {/* Row 4 — action buttons */}
        <motion.div variants={item} className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5 w-full sm:w-auto">
          {[
            {
              label: "Schedule a Call",
              icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="0"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
              arrow: true,
              href: "mailto:japhetbas15@gmail.com?subject=Let's%20Schedule%20a%20Call",
            },
            {
              label: "Send Email",
              icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
              href: "mailto:japhetbas15@gmail.com",
            },
            {
              label: "GitHub",
              icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>,
              href: "https://github.com/JaphetCommits",
              target: "_blank",
            },
          ].map((btn) => (
            <motion.a
              key={btn.label}
              href={btn.href}
              target={btn.target}
              rel={btn.target ? "noopener noreferrer" : undefined}
              onClick={(e) => handleEmailClick(e as any, btn.href)}
              className="inline-flex items-center justify-center gap-2 text-[12px] sm:text-[11px] font-medium px-4 py-2.5 sm:py-2 min-h-[40px] sm:min-h-0 first:col-span-2 text-black/70 dark:text-white/70 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 transition-all duration-300"
              style={{ backdropFilter: "blur(10px)" }}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "hsl(var(--accent))",
                borderColor: "hsl(var(--foreground))",
                color: "hsl(var(--accent-foreground))"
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
