<script setup lang="ts">
import { RouterView } from 'vue-router'
import HeaderVIew from './components/HeaderVIew.vue'
import SearchVew from './components/SearchVew.vue'
</script>

<template>
  <main class="min-h-screen min-w-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
    <HeaderVIew />
    <SearchVew />
    <RouterView />
  </main>
</template>
