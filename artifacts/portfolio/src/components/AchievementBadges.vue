<template>
  <section class="space-y-3">
    <div class="rounded-xl overflow-hidden bg-gray-900 text-white p-5 relative min-h-[200px]">
      <div class="text-gray-400 text-lg mb-3">_&gt;</div>
      <p class="text-xs font-bold tracking-widest text-gray-300 uppercase">Achievement Card</p>
      <p class="text-[10px] tracking-widest text-gray-500 uppercase mt-0.5">Access Card</p>
      <div class="mt-8">
        <p class="text-[10px] text-gray-500 uppercase tracking-widest">Founding Member</p>
        <p class="text-base font-bold tracking-widest mt-0.5">YOUR NAME</p>
        <p class="text-[10px] text-gray-500 uppercase tracking-wider mt-3">Developer</p>
      </div>
      <div class="absolute bottom-5 right-5 w-10 h-10 bg-gray-700 rounded-sm flex items-center justify-center">
        <div class="w-8 h-8 grid grid-cols-3 gap-0.5">
          <div v-for="n in 9" :key="n" class="bg-gray-500 rounded-[1px]" />
        </div>
      </div>
    </div>

    <div class="rounded-xl bg-blue-600 text-white px-4 py-3 flex items-center justify-between">
      <div>
        <p class="text-[10px] font-semibold tracking-wider uppercase opacity-80">I'm part of</p>
        <p class="text-lg font-extrabold tracking-tight leading-none">PH&gt;100</p>
      </div>
      <div class="text-right">
        <p class="text-[9px] opacity-60">Powered by</p>
        <p class="text-xs font-bold tracking-widest">STELLARPH</p>
        <p class="text-[8px] opacity-50 mt-0.5">Top 100 innovators under 30 in the Philippines</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
