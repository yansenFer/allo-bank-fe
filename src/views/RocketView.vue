<script setup lang="ts">
import AddRocketModal from '@/components/AddRocketModal.vue'
import { useRockets } from '@/composables/useRockets'
import { useSearchStore } from '@/stores/search'
import { storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const { rockets, loading, error } = useRockets()
const searchStore = useSearchStore()
const { search } = storeToRefs(searchStore)
const isModalOpen = ref(false)

watch(search, (val) => {
  console.log('SEARCH UPDATED:', val)
})

function onSelectRocket(name: string) {
  return router.push({ name: 'detail rocket', params: { slug: name } })
}
</script>

<template>
  <main>
    <div class="flex flex-col gap-5 w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <AddRocketModal :isOpen="isModalOpen" @close="isModalOpen = false" />
      <button
        @click="isModalOpen = true"
        class="px-6 py-2.5 w-fit self-end bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
      >
        Add Rocket
      </button>
      <div v-if="loading" class="flex justify-center items-center py-16">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>

      <div v-else-if="error" class="text-center py-16">
        <p class="text-red-500 font-semibold">{{ error }}</p>
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="rocket in rockets"
          :key="rocket.id"
          @click="onSelectRocket(rocket.name)"
          class="group cursor-pointer bg-slate-800 border border-slate-700 rounded-lg overflow-hidden hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105"
        >
          <div class="relative w-full h-64 bg-slate-900 overflow-hidden">
            <img
              :src="rocket.flickr_images[0]"
              :alt="rocket.name"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div
              class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
            ></div>
          </div>

          <div class="p-4">
            <h3 class="text-white font-bold text-lg mb-1 truncate">{{ rocket.name }}</h3>
            <p class="text-slate-400 text-sm line-clamp-2 mb-3">{{ rocket.description }}</p>

            <div class="flex flex-wrap gap-2 mb-4">
              <span
                class="inline-block px-2.5 py-1 bg-blue-900/40 text-blue-300 text-xs font-semibold rounded-full"
              >
                {{ rocket.type }}
              </span>
              <span
                class="inline-block px-2.5 py-1 bg-green-900/40 text-green-300 text-xs font-semibold rounded-full"
              >
                {{ rocket.country }}
              </span>
            </div>

            <div
              class="flex items-center justify-between text-xs text-slate-500 border-t border-slate-700 pt-3"
            >
              <span class="font-medium">Click to view details</span>
              <span class="text-blue-400">→</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
