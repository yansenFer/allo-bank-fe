<script setup lang="ts" >
import { useRocket } from "@/composables/useRocket";
import { useRoute, useRouter } from "vue-router";


const router = useRouter()
const route = useRoute()
const id = route.params.id as string
const { rocket, loading, error, fetchRocket } = useRocket(id)


function onBack() {
  router.back()
}

console.log(rocket.value, "<<<")

</script>

<template>
  <div class="mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-1">
        <div class="sticky top-8">
          <div class="rounded-lg overflow-hidden bg-slate-800 border border-slate-700 h-96">
            <img
              :src="rocket?.flickr_images[0] || '/placeholder.svg'"
              :alt="rocket?.name"
              class="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div class="lg:col-span-2 flex flex-col gap-5">
        <div class="mb-6">
          <h1 class="text-4xl font-bold text-white mb-2">{{ rocket?.name }}</h1>
          <span
            v-if="rocket?.type"
            class="inline-block px-3 py-1.5 bg-blue-900/40 text-blue-300 font-semibold rounded-full text-sm"
          >
            {{ rocket?.type }}
          </span>
        </div>

        <div class="mb-8 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
          <h2 class="text-slate-300 font-semibold text-sm uppercase tracking-wider mb-2">Description</h2>
          <p class="text-slate-300 leading-relaxed">{{ rocket?.description }}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div
            v-if="rocket?.cost_per_launch"
            class="p-4 bg-slate-800/50 border border-slate-700 rounded-lg"
          >
            <h3 class="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
              Cost Per Launch
            </h3>
            <p class="text-white text-2xl font-bold">
              ${{ (rocket?.cost_per_launch / 1000000).toFixed(0) }}M
            </p>
          </div>

          <div
            v-if="rocket?.country"
            class="p-4 bg-slate-800/50 border border-slate-700 rounded-lg"
          >
            <h3 class="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
              Country
            </h3>
            <p class="text-white text-lg font-semibold">{{ rocket?.country }}</p>
          </div>

          <div
            v-if="rocket?.first_flight"
            class="p-4 bg-slate-800/50 border border-slate-700 rounded-lg"
          >
            <h3 class="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
              First Flight
            </h3>
            <p class="text-white text-lg font-semibold">
              {{ new Date(rocket?.first_flight).toLocaleDateString() }}
            </p>
          </div>

          <div class="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
            <h3 class="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
              Rocket ID
            </h3>
            <p class="text-white text-lg font-semibold font-mono">{{ rocket?.id }}</p>
          </div>
        </div>

        <button
          @click="onBack"
          class="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
        >
          Back to List
        </button>
      </div>
    </div>
  </div>
</template>
