<template>
  <div class="flex flex-col sm:flex-row gap-5 items-start">
    <div class="w-24 h-24 rounded-xl bg-gray-200 flex-shrink-0 overflow-hidden">
      <img v-if="profile?.avatar" :src="profile.avatar" alt="Profile photo" class="w-full h-full object-cover" />
      <div v-else class="w-full h-full bg-gray-300" />
    </div>

    <div class="flex-1 min-w-0">
      <div class="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <div class="flex items-center gap-2">
            <h1 class="text-xl font-semibold text-gray-900">{{ profile?.name ?? "Your Name" }}</h1>
            <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
              <CheckIcon :size="12" color="white" />
            </span>
          </div>
          <p class="text-sm text-gray-500 mt-0.5 flex items-center gap-1">
            <MapPinIcon :size="13" />
            {{ profile?.location ?? "City, Country" }}
          </p>
        </div>
        <div class="flex items-center gap-1.5 text-xs text-gray-500 border border-gray-200 rounded-md px-2.5 py-1.5">
          <span class="text-yellow-500">★</span>
          <span>{{ profile?.badges?.[0]?.label ?? "Achievement" }}</span>
          <ChevronDownIcon :size="13" />
        </div>
      </div>

      <p class="text-sm text-gray-700 mt-2 font-medium">{{ profile?.title ?? "Developer | Engineer | Creator" }}</p>

      <div class="flex flex-wrap gap-2 mt-3">
        <a
          :href="profile?.calendarUrl ?? '#'"
          target="_blank"
          class="inline-flex items-center gap-1.5 text-xs font-medium bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
        >
          <CalendarIcon :size="13" />
          Schedule a Call
        </a>
        <a
          :href="`mailto:${profile?.email ?? ''}`"
          class="inline-flex items-center gap-1.5 text-xs font-medium border border-gray-200 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors"
        >
          <MailIcon :size="13" />
          Send Email
        </a>
        <a
          :href="profile?.blogUrl ?? '#'"
          target="_blank"
          class="inline-flex items-center gap-1.5 text-xs font-medium border border-gray-200 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors"
        >
          <FileTextIcon :size="13" />
          Read my blog
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CheckIcon, MapPinIcon, ChevronDownIcon, CalendarIcon, MailIcon, FileTextIcon } from "lucide-vue-next";
import type { Profile } from "@/api";

defineProps<{ profile?: Profile | null }>();
</script>
