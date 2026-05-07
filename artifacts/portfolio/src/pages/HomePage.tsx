import ProfileHeader from "@/components/ProfileHeader";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import TechStackSection from "@/components/TechStackSection";
import RecommendationSection from "@/components/RecommendationSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#1c1c1c]">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="bg-[#242424] rounded-xl border border-[#2e2e2e] mb-4 overflow-hidden">
          <ProfileHeader />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="bg-[#242424] rounded-xl border border-[#2e2e2e] overflow-hidden">
              <AboutSection />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#242424] rounded-xl border border-[#2e2e2e] overflow-hidden">
                <TechStackSection />
              </div>
              <div className="bg-[#242424] rounded-xl border border-[#2e2e2e] overflow-hidden">
                <RecommendationSection />
              </div>
            </div>
          </div>

          <div className="bg-[#242424] rounded-xl border border-[#2e2e2e] overflow-hidden">
            <ExperienceSection />
          </div>
        </div>
      </div>
    </div>
  );
}
