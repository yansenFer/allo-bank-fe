/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref, onMounted } from 'vue'
import { getRocketById } from '../services/rocketService'
import type { IRocket } from '@/types/IRocket'

export function useRocket(id: string) {
  const rocket = ref<IRocket | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  const fetchRocket = async () => {
    loading.value = true
    try {
      const res = await getRocketById(id)
      rocket.value = res.data
    } catch (err: any) {
      error.value = err?.message || 'Failed to fetch rocket detail'
    } finally {
      loading.value = false
    }
  }

  onMounted(fetchRocket)

  return {
    rocket,
    loading,
    error,
    fetchRocket, // opsional, kalau mau reload manual
  }
}
