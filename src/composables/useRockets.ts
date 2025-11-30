/* eslint-disable @typescript-eslint/no-explicit-any */
// src/composables/useRockets.ts
import { ref, onMounted } from 'vue'
import { getRockets } from '../services/rocketService'
import type { IRocket } from '@/types/IRocket'

export function useRockets() {
  const rockets = ref<IRocket[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  const fetchRockets = async () => {
    loading.value = true

    try {
      const res = await getRockets()
      rockets.value = res.data
    } catch (err: any) {
      error.value = err?.message || 'Failed to fetch rockets'
    } finally {
      loading.value = false
    }
  }

  onMounted(fetchRockets)

  return {
    rockets,
    loading,
    error,
  }
}
