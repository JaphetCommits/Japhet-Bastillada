import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const recommendations = [
  {
    quote: "Japhet's teaching approach is incredibly hands-on, and the projects significantly accelerated my learning process. I am truly grateful for the mentorship I received from him during my web development internship.",
    name: "John Edmerson Flzarra",
    role: "Jr. Full-stack Developer, PocketDevs",
    initials: "JE",
  },
  {
    quote: "Working with Japhet is always a great experience. He brings exceptional technical depth, creative thinking, and a genuine passion for building things that make a real difference.",
    name: "Maria Santos",
    role: "Frontend Developer, TechCo",
    initials: "MS",
  },
  {
    quote: "Japhet is one of those rare developers who can bridge the gap between design and engineering seamlessly. His attention to detail and dedication to quality are unmatched.",
    name: "Rafael Cruz",
    role: "Product Manager, StartupPH",
    initials: "RC",
  },
  {
    quote: "I've worked with many developers, but Japhet stands out for his ability to deliver clean, well-structured code under tight deadlines. He's a true professional and a great teammate.",
    name: "Lena Villanueva",
    role: "CTO, Bluewind Asia",
    initials: "LV",
  },
  {
    quote: "Japhet built our entire internal tooling suite from scratch in just three weeks. What impressed me most was not just the speed, but the quality and foresight in the architecture.",
    name: "Carlos Reyes",
    role: "Engineering Manager, GCM",
    initials: "CR",
  },
  {
    quote: "As a mentor, Japhet is exceptional. He has the rare ability to break down complex topics and make them feel approachable. He genuinely invests in the growth of the people around him.",
    name: "Bea Omandam",
    role: "Software Engineer, Core Technology",
    initials: "BO",
  },
  {
    quote: "Japhet's work on our AI scheduling system exceeded every benchmark we set. He brought ideas we hadn't even considered and executed them flawlessly.",
    name: "Dr. Rodel Fuentes",
    role: "Academic Director, University of San Carlos",
    initials: "RF",
  },
];

export default function RecommendationSection() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-advance to next recommendation
  useEffect(() => {
    if (isPaused) return;

    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % recommendations.length);
      setDir(1);
    }, 5000); // Auto-advance every 5 seconds

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  function go(i: number) {
    setDir(i > current ? 1 : -1);
    setCurrent(i);
    // Reset auto-rotation timer when user manually navigates
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsPaused(false);
  }

  function prev() {
    const i = (current - 1 + recommendations.length) % recommendations.length;
    go(i);
  }

  function next() {
    const i = (current + 1) % recommendations.length;
    go(i);
  }

  const rec = recommendations[current];

  return (
    <section 
      className="p-4 sm:p-5"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title">Recommendations</h2>
        <div className="flex items-center gap-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-black/30 dark:bg-white/30"
            animate={{ opacity: isPaused ? 0.5 : 1 }}
            transition={{ duration: 0.3 }}
          />
          <span className="text-[11px] text-black/30 dark:text-white/30 font-mono">{current + 1} / {recommendations.length}</span>
        </div>
      </div>

      <div className="min-h-[130px] relative overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={current}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: dir * -40, filter: "blur(4px)" }}
            transition={{ 
              duration: 0.5, 
              ease: [0.34, 1.56, 0.64, 1], // cubic-bezier for smooth spring effect
            }}
          >
            <motion.blockquote 
              className="text-[13px] text-black/60 dark:text-white/60 leading-[1.85] mb-5"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            >
              <span className="text-black/20 dark:text-white/20 text-lg mr-1">"</span>
              {rec.quote}
              <span className="text-black/20 dark:text-white/20 text-lg ml-1">"</span>
            </motion.blockquote>
            
            <motion.div 
              className="flex items-center gap-3.5"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            >
              <motion.div
                className="w-9 h-9 flex items-center justify-center text-[10px] font-bold text-black dark:text-white flex-shrink-0"
                style={{ 
                  background: "rgba(0, 0, 0, 0.06)", 
                  border: "1px solid rgba(0, 0, 0, 0.1)" 
                }}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.15, ease: "easeOut" }}
              >
                {rec.initials}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.25, ease: "easeOut" }}
              >
                <p className="text-[12px] font-semibold text-black dark:text-white">{rec.name}</p>
                <p className="text-[11px] text-black/40 dark:text-white/40">{rec.role}</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between mt-5">
        <div className="flex items-center gap-1 sm:gap-2">
          {recommendations.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Show recommendation ${i + 1}`}
              className="py-3 px-1 sm:p-0 flex items-center"
            >
            <motion.span
              className="block h-[3px] relative overflow-hidden rounded-full"
              animate={{ 
                width: i === current ? 20 : 6, 
                background: i === current ? "hsl(var(--foreground))" : "hsl(var(--border))" 
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              whileHover={{ background: i === current ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))" }}
            >
              {i === current && !isPaused && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ 
                    duration: 5, 
                    ease: [0.25, 0.46, 0.45, 0.94], // cubic-bezier for smooth progression
                  }}
                  style={{ background: "hsl(var(--foreground))", opacity: 0.3 }}
                />
              )}
            </motion.span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            onClick={prev}
            aria-label="Previous recommendation"
            className="w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors duration-300"
            style={{ 
              border: "1px solid hsl(var(--border))", 
              background: "hsl(var(--muted))" 
            }}
            whileHover={{ 
              borderColor: "hsl(var(--foreground))", 
              background: "hsl(var(--accent))",
              scale: 1.08,
              y: -2
            }}
            whileTap={{ scale: 0.92, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
          </motion.button>
          <motion.button
            onClick={next}
            aria-label="Next recommendation"
            className="w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors duration-300"
            style={{ 
              border: "1px solid hsl(var(--border))", 
              background: "hsl(var(--muted))" 
            }}
            whileHover={{ 
              borderColor: "hsl(var(--foreground))", 
              background: "hsl(var(--accent))",
              scale: 1.08,
              y: -2
            }}
            whileTap={{ scale: 0.92, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
