'use client'

import axios, { AxiosInstance } from 'axios'
import { getSession } from '@/utils/tools/session'

export const getAxiosClient: (_?: boolean) => AxiosInstance = (
  form = false
) => {
  const s = getSession()
  return axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_BASEURL as string,
    headers: {
      Authorization: !!s?.trim?.() ? `Bearer ${getSession()}` : undefined,
      'Content-Type': form ? 'multipart/form-data' : 'application/json',
    },
  })
}
