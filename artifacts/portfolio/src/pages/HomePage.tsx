import ProfileHeader from "@/components/ProfileHeader";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import TechStackSection from "@/components/TechStackSection";
import RecommendationSection from "@/components/RecommendationSection";
import RecentProjects from "@/components/RecentProjects";
import RecentCertifications from "@/components/RecentCertifications";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#111111]">
      <div className="max-w-5xl mx-auto px-4 py-6">

        <div className="section-card profile-header-bg mb-4">
          <ProfileHeader />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="section-card">
              <AboutSection />
            </div>
            <div className="section-card">
              <TechStackSection />
            </div>
            <div className="section-card">
              <RecentProjects />
            </div>
            <div className="section-card">
              <RecentCertifications />
            </div>
            <div className="section-card">
              <RecommendationSection />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="section-card">
              <ExperienceSection />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
