<template>
  <section>
    <h2 class="text-sm font-semibold text-gray-900 mb-3">About</h2>
    <div class="space-y-3">
      <p v-for="(para, i) in paragraphs" :key="i" class="text-sm text-gray-600 leading-relaxed">
        {{ para }}
      </p>
      <div v-if="!paragraphs.length" class="space-y-2">
        <div class="h-3 bg-gray-100 rounded w-full" />
        <div class="h-3 bg-gray-100 rounded w-5/6" />
        <div class="h-3 bg-gray-100 rounded w-4/6" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Profile } from "@/api";
import { computed } from "vue";

const props = defineProps<{ profile?: Profile | null }>();

const paragraphs = computed(() => props.profile?.bio ?? []);
</script>
