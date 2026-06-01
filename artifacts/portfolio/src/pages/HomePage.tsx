import { motion } from "framer-motion";
import ProfileHeader from "@/components/ProfileHeader";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import TechStackSection from "@/components/TechStackSection";
import RecommendationSection from "@/components/RecommendationSection";
import RecentProjects from "@/components/RecentProjects";
import RecentCertifications from "@/components/RecentCertifications";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import vipCard from "@/assets/vip-card.png";

function RevealCard({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isInView } = useScrollReveal();
  return (
    <motion.div
      ref={ref}
      className={`section-card ${className}`}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* Profile Header Block */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <ProfileHeader />
        </motion.div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <RevealCard delay={0.05}><AboutSection /></RevealCard>
            <RevealCard delay={0.1}><TechStackSection /></RevealCard>
            <RevealCard delay={0.15}><RecentProjects /></RevealCard>
            <RevealCard delay={0.2}><RecentCertifications /></RevealCard>
            <RevealCard delay={0.25}><RecommendationSection /></RevealCard>
          </div>
          
          {/* Right Column (Sidebar Container) */}
          <div className="h-fit relative lg:-top-[65px]">
            <div className="flex flex-col gap-4">
              
              {/* VIP Membership Card Asset */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut", delay: 0.05 }}
                className="w-full overflow-hidden rounded-xl select-none"
              >
                <img 
                  src={vipCard} 
                  alt="VIP Members Only Card" 
                  className="w-full h-auto object-cover block"
                  draggable="false"
                />
              </motion.div>
              
              {/* Experience Timeline Section */}
              <RevealCard delay={0.1}>
                <ExperienceSection />
              </RevealCard>
              
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}