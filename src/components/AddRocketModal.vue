<script setup lang="ts">
import { reactive } from 'vue'

interface Rocket {
  id: string
  name: string
  description: string
  rocketType: string
  country: string
  costPerLaunch: number
  image: string
}

const props = defineProps<{
  isOpen: boolean
  onClose: () => void
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'add', rocket: Rocket): void
}>()

const formData = reactive({
  name: '',
  description: '',
  rocketType: '',
  country: '',
  costPerLaunch: '',
})

const resetForm = () => {
  formData.name = ''
  formData.description = ''
  formData.rocketType = ''
  formData.country = ''
  formData.costPerLaunch = ''
}

const handleSubmit = () => {
  if (!formData.name.trim() || !formData.description.trim()) {
    alert('Please fill in all required fields')
    return
  }

  const newRocket: Rocket = {
    id: Date.now().toString(),
    name: formData.name,
    description: formData.description,
    rocketType: formData.rocketType || 'Unknown',
    country: formData.country || 'N/A',
    costPerLaunch: formData.costPerLaunch ? parseInt(formData.costPerLaunch) : 0,
    image: '/custom-rocket.jpg',
  }

  emit('add', newRocket)
  resetForm()
}
</script>

<template>
  <div
    v-if="props.isOpen"
    class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
  >
    <div class="bg-slate-800 border border-slate-700 rounded-lg max-w-md w-full shadow-xl">
      <div class="flex items-center justify-between p-6 border-b border-slate-700">
        <h2 class="text-xl font-bold text-white">Add New Rocket</h2>
        <button
          @click="props.onClose()"
          class="text-slate-400 hover:text-white text-2xl transition-colors duration-200"
        >
          ×
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="p-6 flex flex-col gap-5">
        <div>
          <label class="block text-slate-300 font-semibold text-sm mb-2">Rocket Name *</label>
          <input
            type="text"
            v-model="formData.name"
            class="w-full px-4 py-2.5 bg-slate-700 text-white placeholder-slate-400 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors duration-200"
          />
        </div>

        <div>
          <label class="block text-slate-300 font-semibold text-sm mb-2">Description *</label>
          <textarea
            v-model="formData.description"
            rows="3"
            class="w-full px-4 py-2.5 bg-slate-700 text-white placeholder-slate-400 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors duration-200 resize-none"
          />
        </div>

        <div>
          <label class="block text-slate-300 font-semibold text-sm mb-2">Rocket Type</label>
          <input
            type="text"
            v-model="formData.rocketType"
            class="w-full px-4 py-2.5 bg-slate-700 text-white placeholder-slate-400 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors duration-200"
          />
        </div>

        <div>
          <label class="block text-slate-300 font-semibold text-sm mb-2">Country</label>
          <input
            type="text"
            v-model="formData.country"
            class="w-full px-4 py-2.5 bg-slate-700 text-white placeholder-slate-400 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors duration-200"
          />
        </div>

        <div>
          <label class="block text-slate-300 font-semibold text-sm mb-2">Cost Per Launch ($)</label>
          <input
            type="number"
            v-model="formData.costPerLaunch"
            class="w-full px-4 py-2.5 bg-slate-700 text-white placeholder-slate-400 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition-colors duration-200"
          />
        </div>

        <div class="flex gap-3 pt-4">
          <button
            type="button"
            @click="emit('close')"
            class="flex-1 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            Add Rocket
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
