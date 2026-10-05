import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";

import tabulationImg from "../assets/CCS MR. AND MS. TABULATION SYSTEM.jpg";
import dayongImg from "../assets/PLATFORM DAYOGN.png";
import ssgImg from "../assets/SSG VOTING SYSTEM.jpg";
import creativesImg from "../assets/Creatives website. UI and backend.png";

const allProjects = [
  {
    name: "Creatives Website",
    desc: "Portfolio and Creative Agency Platform",
    url: "creatives.web",
    tag: "ui/ux · fullstack",
    detail: "A full-stack portfolio platform for a creative agency, featuring a custom UI/UX design and a robust backend for managing creative assets.",
    role: "UI/UX & Backend",
    image: creativesImg,
  },
  {
    name: "SSG Voting System",
    desc: "Supreme Student Government Voting Platform",
    url: "ssg-voting.app",
    tag: "web · secure",
    detail: "A secure and efficient electronic voting system designed for the Supreme Student Government elections, ensuring real-time results and vote integrity.",
    image: ssgImg,
  },
  {
    name: "Dayong Platform",
    desc: "AI-driven community platform",
    url: "dayong.app",
    tag: "ai · fullstack",
    detail: "A modern platform focused on community building and problem-solving.",
    role: "Fullstack AI-Driven Development",
    image: dayongImg,
  },
  {
    name: "CCS Tabulation System",
    desc: "Mr. and Ms. Pageant Scoring System",
    url: "ccs-tabulation.web",
    tag: "ui/ux · web",
    detail: "A real-time scoring and tabulation system used by judges to seamlessly score candidates during the pageant.",
    role: "Lead UI/UX",
    image: tabulationImg,
  },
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
  {
    name: "PocketLedger",
    desc: "Personal finance tracker for freelancers",
    url: "pocketledger.app",
    tag: "finance · web",
    detail: "A lightweight budgeting and invoicing tool built for freelancers. Tracks income, expenses, and auto-generates professional PDF invoices using React and Supabase.",
  },
  {
    name: "FormFlux",
    desc: "Drag-and-drop form builder with analytics",
    url: "formflux.io",
    tag: "saas · web",
    detail: "A no-code form builder with conditional logic, multi-step flows, response analytics, and webhook integrations. Built with Vue.js and a custom Node.js backend.",
  },
  {
    name: "CampusPass",
    desc: "Digital visitor & student ID management",
    url: "campuspass.ph",
    tag: "education · mobile",
    detail: "A React Native mobile app for schools to manage campus visitor logs, student IDs, and gate access via QR codes — deployed across 5 schools in Mindanao.",
  },
  {
    name: "NotiFlow",
    desc: "Multi-channel notification orchestration",
    url: "notiflow.dev",
    tag: "api · saas",
    detail: "A developer-facing notification API that routes messages across SMS, email, push, and in-app channels with smart fallback logic and delivery analytics.",
  },
];

const INITIAL_COUNT = 4;

function ProjectCard({ proj, isOpen, onClick }: { proj: any, isOpen: boolean, onClick: () => void }) {
  return (
    <motion.div
      className="project-card cursor-pointer h-full flex flex-col justify-between"
      onClick={onClick}
      whileHover={{ 
        borderColor: "hsl(var(--foreground))",
        backgroundColor: "hsl(var(--muted))",
        scale: 1.01
      }}
      whileTap={{ scale: 0.99 }}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.22 }}
    >
      <div>
        {proj.image && (
          <div className="mb-3 w-full h-32 sm:h-40 rounded bg-black/5 dark:bg-white/5 overflow-hidden border border-black/10 dark:border-white/10">
            <img src={proj.image} alt={proj.name} className="w-full h-full object-cover object-top" />
          </div>
        )}
        <div className="flex items-start justify-between gap-1">
          <h3 className="text-[13px] font-semibold mb-1">{proj.name}</h3>
          <motion.svg
            width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            className="flex-shrink-0 mt-0.5 opacity-30"
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <path d="M12 5v14M5 12h14"/>
          </motion.svg>
        </div>
        <p className="text-[11px] opacity-60 leading-relaxed mb-2">{proj.desc}</p>
        <span className="text-[10px] opacity-40 font-mono">{proj.url}</span>
      </div>
      <div className="mt-2.5 flex items-center gap-2 flex-wrap">
        <span 
          className="text-[10px] px-2 py-0.5" 
          style={{ 
            background: "hsl(var(--muted))", 
            border: "1px solid hsl(var(--border))",
            color: "hsl(var(--foreground))"
          }}
        >
          {proj.tag}
        </span>
        {proj.role && (
          <span 
            className="text-[10px] font-medium px-2 py-0.5" 
            style={{ 
              background: "hsl(var(--primary) / 0.1)", 
              border: "1px solid hsl(var(--primary) / 0.2)",
              color: "hsl(var(--primary))"
            }}
          >
            Role: {proj.role}
          </span>
        )}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.p
            className="text-[11px] opacity-60 leading-relaxed mt-3.5 pt-3.5"
            style={{ borderTop: "1px solid hsl(var(--border))" }}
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
}

export default function RecentProjects() {
  const [activeMain, setActiveMain] = useState<number | null>(null);
  const [activeModal, setActiveModal] = useState<number | null>(null);

  const displayed = allProjects.slice(0, INITIAL_COUNT);

  return (
    <section className="p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Recent Projects</h2>
        <Dialog>
          <DialogTrigger asChild>
            <button className="view-all-link flex items-center gap-1 group">
              View All
              <motion.svg
                width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                className="transition-transform group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </motion.svg>
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-4xl bg-[hsl(var(--card))] border-[hsl(var(--border))] max-h-[85vh] flex flex-col p-4 sm:p-6">
            <DialogHeader className="mb-2 shrink-0">
              <DialogTitle className="text-lg font-semibold text-[hsl(var(--foreground))]">All Projects</DialogTitle>
              <DialogDescription className="text-sm text-[hsl(var(--muted-foreground))]">
                A complete showcase of my recent featured work and projects.
              </DialogDescription>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto pr-2 -mr-2 pb-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {allProjects.map((proj, i) => (
                  <ProjectCard 
                    key={proj.name} 
                    proj={proj} 
                    isOpen={activeModal === i} 
                    onClick={() => setActiveModal(activeModal === i ? null : i)} 
                  />
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-3" layout>
        {displayed.map((proj, i) => (
          <ProjectCard 
            key={proj.name} 
            proj={proj} 
            isOpen={activeMain === i} 
            onClick={() => setActiveMain(activeMain === i ? null : i)} 
          />
        ))}
      </motion.div>
    </section>
  );
}
