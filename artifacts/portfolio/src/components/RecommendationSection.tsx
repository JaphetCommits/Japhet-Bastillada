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
];

export default function RecommendationSection() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);

  function go(i: number) {
    setDir(i > current ? 1 : -1);
    setCurrent(i);
  }

  const rec = recommendations[current];

  return (
    <section className="p-5">
      <h2 className="section-title mb-4">Recommendations</h2>

      <div className="min-h-[120px] relative overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={current}
            custom={dir}
            initial={{ opacity: 0, x: dir * 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -30 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <blockquote className="text-[13px] text-[#aaa] leading-[1.8] mb-4 italic">
              <span className="text-[#555] text-lg mr-1">"</span>
              {rec.quote}
              <span className="text-[#555] text-lg ml-1">"</span>
            </blockquote>
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 flex items-center justify-center text-[10px] font-bold text-[#e0e0e0] flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #3a3a3a, #1e1e1e)", border: "1px solid #444" }}
              >
                {rec.initials}
              </div>
              <div>
                <p className="text-[12px] font-semibold text-[#e0e0e0]">{rec.name}</p>
                <p className="text-[11px] text-[#777]">{rec.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-1.5 mt-4">
        {recommendations.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => go(i)}
            className="h-[3px]"
            animate={{ width: i === current ? 16 : 4, background: i === current ? "#888" : "#2a2a2a" }}
            transition={{ duration: 0.2 }}
            whileHover={{ background: "#aaa" }}
          />
        ))}
      </div>
    </section>
  );
}
