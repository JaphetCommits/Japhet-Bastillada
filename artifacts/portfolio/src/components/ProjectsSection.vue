<template>
  <section>
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-sm font-semibold text-gray-900">Recent Projects</h2>
      <RouterLink to="/projects" class="text-xs text-blue-600 hover:underline flex items-center gap-0.5">
        View All <ChevronRightIcon :size="13" />
      </RouterLink>
    </div>

    <div v-if="projects?.length" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <a
        v-for="project in projects"
        :key="project._id"
        :href="project.url"
        target="_blank"
        class="border border-gray-200 rounded-lg p-4 bg-white hover:border-gray-300 hover:shadow-sm transition-all group"
      >
        <div class="w-full h-28 bg-gray-100 rounded-md mb-3 flex items-center justify-center text-gray-300">
          <ImageIcon :size="28" />
        </div>
        <h3 class="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{{ project.name }}</h3>
        <p class="text-xs text-gray-500 mt-1">{{ project.description }}</p>
        <span class="inline-block mt-2 text-xs text-gray-400 border border-gray-100 bg-gray-50 rounded px-2 py-0.5">
          {{ project.url.replace(/^https?:\/\//, "") }}
        </span>
      </a>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div v-for="n in 2" :key="n" class="border border-gray-200 rounded-lg p-4 bg-white">
        <div class="w-full h-28 bg-gray-100 rounded-md mb-3" />
        <div class="h-3.5 bg-gray-100 rounded w-24 mb-1.5" />
        <div class="h-3 bg-gray-100 rounded w-full" />
        <div class="h-3 bg-gray-100 rounded w-20 mt-2" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
import { ChevronRightIcon, ImageIcon } from "lucide-vue-next";
import type { Project } from "@/api";

defineProps<{ projects?: Project[] | null }>();
</script>
