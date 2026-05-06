<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <div class="flex items-center gap-3 mb-6">
      <RouterLink to="/" class="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
        <ChevronLeftIcon :size="15" /> Back
      </RouterLink>
      <h1 class="text-lg font-semibold text-gray-900">Tech Stack</h1>
    </div>

    <div v-if="techStack?.length" class="space-y-8">
      <div v-for="cat in techStack" :key="cat.category">
        <h2 class="text-sm font-semibold text-gray-700 mb-3 border-b border-gray-100 pb-2">{{ cat.category }}</h2>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="skill in cat.skills"
            :key="skill"
            class="text-sm border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg bg-white hover:border-gray-300 transition-colors"
          >
            {{ skill }}
          </span>
        </div>
      </div>
    </div>

    <div v-else class="space-y-8">
      <div v-for="n in 3" :key="n" class="animate-pulse">
        <div class="h-4 bg-gray-100 rounded w-32 mb-3" />
        <div class="flex gap-2 flex-wrap">
          <div v-for="m in 6" :key="m" class="h-8 bg-gray-100 rounded-lg w-20" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import { ChevronLeftIcon } from "lucide-vue-next";
import { fetchTechStack } from "@/api";
import type { TechCategory } from "@/api";

const techStack = ref<TechCategory[] | null>(null);

onMounted(async () => {
  try {
    techStack.value = await fetchTechStack();
  } catch (e) {
    console.error("Failed to load tech stack", e);
  }
});
</script>
