import InstagramHighlights from '@/components/InstagramHighlights';
import { motion } from "framer-motion";
import ProfileHeader from "@/components/ProfileHeader";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import TechStackSection from "@/components/TechStackSection";
import RecommendationSection from "@/components/RecommendationSection";
import RecentProjects from "@/components/RecentProjects";
import RecentCertifications from "@/components/RecentCertifications";
import Gallery from "@/components/Gallery";
import Documentaries from "@/components/Documentaries";
import FooterSection from "@/components/FooterSection";
import { ChatWidget } from "@/components/ChatWidget";
import { useScrollReveal, type ScrollRevealType } from "@/hooks/useScrollReveal";

function RevealCard({ 
  children, 
  className = "", 
  delay = 0,
  type = "fadeUp"
}: { 
  children: React.ReactNode; 
  className?: string; 
  delay?: number;
  type?: ScrollRevealType;
}) {
  const { ref, variants } = useScrollReveal({ delay, type, once: true });
  return (
    <motion.div
      ref={ref}
      className={`section-card ${className}`}
      initial={variants.initial}
      whileInView={variants.animate}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

import InstagramHighlights from "@/components/InstagramHighlights";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <ChatWidget />
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-3 sm:py-6 pb-24 sm:pb-6">

        {/* Profile Header Block */}
        <motion.div
          className="mb-3 sm:mb-4"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <ProfileHeader />
        </motion.div>

        {/* Instagram Highlights (Stories) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.02 }}
        >
          <InstagramHighlights />
        </motion.div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 items-start">
          
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-2 flex flex-col gap-3 sm:gap-4 min-w-0">
            <RevealCard delay={0.05}><AboutSection /></RevealCard>
            <RevealCard delay={0.1} type="scale"><TechStackSection /></RevealCard>
            {/* Experience inline on mobile/tablet (sidebar is below everything otherwise) */}
            <RevealCard delay={0.1} className="lg:hidden"><ExperienceSection /></RevealCard>
            <RevealCard delay={0.15}><RecentProjects /></RevealCard>
            <RevealCard delay={0.2} type="fadeRight"><RecentCertifications /></RevealCard>
            <RevealCard delay={0.25}><Gallery /></RevealCard>
            <RevealCard delay={0.3} type="fadeRight"><Documentaries /></RevealCard>
            <RevealCard delay={0.35} type="scale"><RecommendationSection /></RevealCard>
            <RevealCard delay={0.4}><FooterSection /></RevealCard>
          </div>
          
          {/* Right Column (Sidebar Container) — desktop only */}
          <div className="h-fit hidden lg:block">
            <div className="flex flex-col gap-3 sm:gap-4">
              
              {/* Experience Timeline Section */}
              <RevealCard delay={0.1} type="fadeLeft">
                <ExperienceSection />
              </RevealCard>
              
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
