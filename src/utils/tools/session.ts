'use client'

const key = process.env.NEXT_PUBLIC_SESSION_KEY || 'session'

export const setSession = (token: string) => {
  localStorage.setItem(key, token)
}

export const getSession = () => {
  return localStorage.getItem(key)
}

export const deleteSession = () => {
  localStorage.removeItem(key)
}
