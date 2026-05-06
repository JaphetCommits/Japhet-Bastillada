<template>
  <section>
    <h2 class="text-sm font-semibold text-gray-900 mb-3">Experience</h2>

    <div v-if="experience?.length" class="space-y-3">
      <div v-for="item in experience" :key="item._id" class="flex items-start gap-3">
        <div class="mt-1 flex-shrink-0">
          <div
            :class="[
              'w-3 h-3 rounded flex items-center justify-center',
              item.status === 'dot' ? 'rounded-full bg-gray-900' : 'border-2 border-gray-300'
            ]"
          />
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-gray-900 leading-snug">{{ item.role }}</p>
          <p class="text-xs text-gray-500 mt-0.5">{{ item.company }}</p>
        </div>
        <span class="text-xs text-gray-400 flex-shrink-0 mt-0.5">{{ item.year }}</span>
      </div>
    </div>

    <div v-else class="space-y-3">
      <div v-for="n in 5" :key="n" class="flex items-start gap-3">
        <div class="w-3 h-3 rounded border-2 border-gray-200 mt-1 flex-shrink-0" />
        <div class="flex-1">
          <div class="h-3.5 bg-gray-100 rounded w-36 mb-1" />
          <div class="h-3 bg-gray-100 rounded w-24" />
        </div>
        <div class="h-3 bg-gray-100 rounded w-8" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Experience } from "@/api";

defineProps<{ experience?: Experience[] | null }>();
</script>
