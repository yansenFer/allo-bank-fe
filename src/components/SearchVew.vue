<script setup lang="ts">
import { useSearchStore } from '@/stores/search'
import { storeToRefs } from 'pinia'

const searchStore = useSearchStore()
const { search } = storeToRefs(searchStore)
</script>

<template>
  <div class="border-b border-slate-700 bg-slate-800/30">
    <div class="mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <input
        type="text"
        placeholder="Search rockets by name or description..."
        v-model="search"
        class="w-full px-4 py-3 bg-slate-700 text-white placeholder-slate-400 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors duration-200"
      />
    </div>
  </div>
</template>
