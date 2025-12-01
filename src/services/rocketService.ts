import type { IRocket } from '@/types/IRocket'
import axiosClient from '../api/axiosClient'
import type { AxiosResponse } from 'axios'

export const getRockets = (): Promise<AxiosResponse<IRocket[]>> => {
  return axiosClient.get<IRocket[]>('/rockets')
}

export const getRocketById = (id: string): Promise<AxiosResponse<IRocket>> => {
  return axiosClient.get<IRocket>(`/rockets/${id}`)
}
