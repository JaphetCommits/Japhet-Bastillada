import { useState } from "react";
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

  function go(i: number) {
    setDir(i > current ? 1 : -1);
    setCurrent(i);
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
    <section className="p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title">Recommendations</h2>
        <span className="text-[11px] text-black/30 dark:text-white/30 font-mono">{current + 1} / {recommendations.length}</span>
      </div>

      <div className="min-h-[130px] relative overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={current}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            <blockquote className="text-[13px] text-black/60 dark:text-white/60 leading-[1.85] mb-5">
              <span className="text-black/20 dark:text-white/20 text-lg mr-1">"</span>
              {rec.quote}
              <span className="text-black/20 dark:text-white/20 text-lg ml-1">"</span>
            </blockquote>
            <div className="flex items-center gap-3.5">
              <div
                className="w-9 h-9 flex items-center justify-center text-[10px] font-bold text-black dark:text-white flex-shrink-0"
                style={{ 
                  background: "rgba(0, 0, 0, 0.06)", 
                  border: "1px solid rgba(0, 0, 0, 0.1)" 
                }}
              >
                {rec.initials}
              </div>
              <div>
                <p className="text-[12px] font-semibold text-black dark:text-white">{rec.name}</p>
                <p className="text-[11px] text-black/40 dark:text-white/40">{rec.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between mt-5">
        <div className="flex items-center gap-2">
          {recommendations.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => go(i)}
              className="h-[3px]"
              animate={{ 
                width: i === current ? 20 : 6, 
                background: i === current ? "hsl(var(--foreground))" : "hsl(var(--border))" 
              }}
              transition={{ duration: 0.2 }}
              whileHover={{ background: i === current ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))" }}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            onClick={prev}
            className="w-7 h-7 flex items-center justify-center text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-all duration-300"
            style={{ 
              border: "1px solid hsl(var(--border))", 
              background: "hsl(var(--muted))" 
            }}
            whileHover={{ 
              borderColor: "hsl(var(--foreground))", 
              background: "hsl(var(--accent))",
              scale: 1.05
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
          </motion.button>
          <motion.button
            onClick={next}
            className="w-7 h-7 flex items-center justify-center text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-all duration-300"
            style={{ 
              border: "1px solid hsl(var(--border))", 
              background: "hsl(var(--muted))" 
            }}
            whileHover={{ 
              borderColor: "hsl(var(--foreground))", 
              background: "hsl(var(--accent))",
              scale: 1.05
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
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
