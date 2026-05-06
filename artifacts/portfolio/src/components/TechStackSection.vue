<template>
  <section>
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-sm font-semibold text-gray-900">Tech Stack</h2>
      <RouterLink to="/tech-stack" class="text-xs text-blue-600 hover:underline flex items-center gap-0.5">
        View All <ChevronRightIcon :size="13" />
      </RouterLink>
    </div>

    <div v-if="techStack?.length" class="space-y-3">
      <div v-for="cat in displayCategories" :key="cat.category">
        <p class="text-xs font-medium text-gray-500 mb-1.5">{{ cat.category }}</p>
        <div class="flex flex-wrap gap-1.5">
          <span
            v-for="skill in cat.skills"
            :key="skill"
            class="text-xs border border-gray-200 text-gray-700 px-2 py-0.5 rounded-md bg-white"
          >
            {{ skill }}
          </span>
        </div>
      </div>
    </div>

    <div v-else class="space-y-3">
      <div v-for="n in 3" :key="n">
        <div class="h-3 bg-gray-100 rounded w-20 mb-2" />
        <div class="flex gap-1.5 flex-wrap">
          <div v-for="m in 4" :key="m" class="h-6 bg-gray-100 rounded w-16" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { ChevronRightIcon } from "lucide-vue-next";
import type { TechCategory } from "@/api";

const props = defineProps<{ techStack?: TechCategory[] | null }>();

const displayCategories = computed(() => props.techStack?.slice(0, 3) ?? []);
</script>
