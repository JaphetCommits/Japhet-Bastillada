<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <div class="flex items-center gap-3 mb-6">
      <RouterLink to="/" class="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
        <ChevronLeftIcon :size="15" /> Back
      </RouterLink>
      <h1 class="text-lg font-semibold text-gray-900">All Projects</h1>
    </div>

    <div v-if="projects?.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <a
        v-for="project in projects"
        :key="project._id"
        :href="project.url"
        target="_blank"
        class="border border-gray-200 rounded-xl p-4 bg-white hover:border-gray-300 hover:shadow-sm transition-all group"
      >
        <div class="w-full h-32 bg-gray-100 rounded-lg mb-3 flex items-center justify-center text-gray-300">
          <ImageIcon :size="28" />
        </div>
        <h3 class="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{{ project.name }}</h3>
        <p class="text-xs text-gray-500 mt-1 leading-relaxed">{{ project.description }}</p>
        <div class="flex flex-wrap gap-1.5 mt-2">
          <span
            v-for="tag in project.tags"
            :key="tag"
            class="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
          >{{ tag }}</span>
        </div>
        <p class="text-xs text-gray-400 mt-2">{{ project.url.replace(/^https?:\/\//, "") }}</p>
      </a>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="n in 6" :key="n" class="border border-gray-200 rounded-xl p-4 bg-white animate-pulse">
        <div class="w-full h-32 bg-gray-100 rounded-lg mb-3" />
        <div class="h-4 bg-gray-100 rounded w-24 mb-2" />
        <div class="h-3 bg-gray-100 rounded w-full mb-1" />
        <div class="h-3 bg-gray-100 rounded w-4/5" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import { ChevronLeftIcon, ImageIcon } from "lucide-vue-next";
import { fetchProjects } from "@/api";
import type { Project } from "@/api";

const projects = ref<Project[] | null>(null);

onMounted(async () => {
  try {
    projects.value = await fetchProjects();
  } catch (e) {
    console.error("Failed to load projects", e);
  }
});
</script>
