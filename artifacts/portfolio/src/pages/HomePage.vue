<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 space-y-8">
        <ProfileHeader :profile="profile" />
        <div class="border-t border-gray-100" />
        <AboutSection :profile="profile" />
        <div class="border-t border-gray-100" />
        <TechStackSection :tech-stack="techStack" />
        <div class="border-t border-gray-100" />
        <ProjectsSection :projects="featuredProjects" />
      </div>

      <div class="space-y-6">
        <AchievementBadges />
        <div class="border border-gray-200 rounded-xl p-4 bg-white">
          <ExperienceSection :experience="experience" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import ProfileHeader from "@/components/ProfileHeader.vue";
import AboutSection from "@/components/AboutSection.vue";
import TechStackSection from "@/components/TechStackSection.vue";
import ProjectsSection from "@/components/ProjectsSection.vue";
import ExperienceSection from "@/components/ExperienceSection.vue";
import AchievementBadges from "@/components/AchievementBadges.vue";
import { fetchProfile, fetchTechStack, fetchProjects, fetchExperience } from "@/api";
import type { Profile, TechCategory, Project, Experience } from "@/api";

const profile = ref<Profile | null>(null);
const techStack = ref<TechCategory[] | null>(null);
const featuredProjects = ref<Project[] | null>(null);
const experience = ref<Experience[] | null>(null);

onMounted(async () => {
  try {
    const [p, ts, proj, exp] = await Promise.all([
      fetchProfile(),
      fetchTechStack(),
      fetchProjects(true),
      fetchExperience(),
    ]);
    profile.value = p;
    techStack.value = ts;
    featuredProjects.value = proj;
    experience.value = exp;
  } catch (e) {
    console.error("Failed to load data", e);
  }
});
</script>
