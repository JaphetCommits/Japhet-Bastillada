import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const visibleCategories = [
  {
    name: "Frontend",
    skills: ["JavaScript", "TypeScript", "React", "Vue.js", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: ["Python", "JavaScript", "C#", "Node.js", "Go"],
  },
  {
    name: "DevOps & Cloud",
    skills: ["AWS", "Docker", "Git", "Firebase"],
  },
];

const hiddenCategories = [
  {
    name: "Mobile",
    skills: ["React Native", "Expo", "Flutter"],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"],
  },
  {
    name: "AI & ML",
    skills: ["OpenAI API", "LangChain", "HuggingFace", "TensorFlow", "Ollama"],
  },
  {
    name: "Tools & Workflow",
    skills: ["VS Code", "Figma", "Postman", "Linear", "GitHub Actions"],
  },
];

function BadgeList({ cats, startDelay = 0 }: { cats: typeof visibleCategories; startDelay?: number }) {
  return (
    <>
      {cats.map((cat, ci) => (
        <div key={cat.name}>
          <p className="text-[11px] font-medium text-black/40 dark:text-white/40 mb-2.5 uppercase tracking-wider">{cat.name}</p>
          <div className="flex flex-wrap gap-2">
            {cat.skills.map((name, si) => (
              <motion.span
                key={name}
                className="inline-flex items-center text-[11px] font-medium px-3 py-1.5 text-black/70 dark:text-white/70 cursor-default"
                style={{ 
                  background: "hsl(var(--muted))", 
                  border: "1px solid hsl(var(--border))",
                  backdropFilter: "blur(10px)"
                }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: startDelay + ci * 0.06 + si * 0.03, duration: 0.22 }}
                whileHover={{ 
                  scale: 1.05, 
                  color: "hsl(var(--foreground))", 
                  borderColor: "hsl(var(--foreground))",
                  background: "hsl(var(--accent))"
                }}
                whileTap={{ scale: 0.95 }}
              >
                {name}
              </motion.span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export default function TechStackSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Tech Stack</h2>
        <button
          onClick={() => setExpanded((v) => !v)}
          className="view-all-link flex items-center gap-1"
        >
          {expanded ? "Show Less" : "View All"}
          <motion.svg
            width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <path d="M6 9l6 6 6-6"/>
          </motion.svg>
        </button>
      </div>

      <div className="space-y-4">
        <BadgeList cats={visibleCategories} />

        <AnimatePresence>
          {expanded && (
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <BadgeList cats={hiddenCategories} startDelay={0.05} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
