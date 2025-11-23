'use client'

import axios, { AxiosInstance } from 'axios'
import { getSession } from '@/utils/tools/session'

type AxiosClientOptions = {
  form?: boolean
  skipAuth?: boolean
}

// export const getAxiosClient: (_?: boolean) => AxiosInstance = (
//   form = false
// ) => {
//   const s = getSession()
//   return axios.create({
//     baseURL: process.env.NEXT_PUBLIC_BACKEND_BASEURL as string,
//     headers: {
//       Authorization: !!s?.trim?.() ? `Bearer ${getSession()}` : undefined,
//       'Content-Type': form ? 'multipart/form-data' : 'application/json',
//     },
//   })
// }

export function getAxiosClient(
  arg?: boolean | AxiosClientOptions,
  lang?: Locale
): AxiosInstance {
  // normalize args
  const opts: AxiosClientOptions =
    typeof arg === 'boolean' ? { form: arg } : (arg ?? {})

  const { form = false, skipAuth = false } = opts
  const token = skipAuth ? null : (getSession()?.trim() ?? null)

  const headers: Record<string, string> = {
    'Content-Type': form ? 'multipart/form-data' : 'application/json',
    'Accept-Language': lang || "en",
  }

  if (token) headers.Authorization = `Bearer ${token}`

  return axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_BASEURL as string,
    headers,
  })
}

/** convenience wrapper if you prefer calling a separate function */
export const getAxiosClientNoAuth = (form = false) =>
  getAxiosClient({ form, skipAuth: true })

export function getChatAxiosClient(
  arg?: boolean | AxiosClientOptions,
  lang?: Locale
): AxiosInstance {
  // normalize args
  const opts: AxiosClientOptions =
    typeof arg === 'boolean' ? { form: arg } : (arg ?? {})

  const { form = false, skipAuth = false } = opts
  const token = skipAuth ? null : (getSession()?.trim() ?? null)

  const headers: Record<string, string> = {
    'Content-Type': form ? 'multipart/form-data' : 'application/json',
    'X-Language': lang || "en",
  }

  if (token) headers.Authorization = `Bearer ${token}`

  return axios.create({
    baseURL: process.env.NEXT_PUBLIC_CHAT_BACKEND_BASEURL as string,
    headers,
  })
}

/** convenience wrapper if you prefer calling a separate function */
export const getChatAxiosClientNoAuth = (form = false) =>
  getChatAxiosClient({ form, skipAuth: true })
