'use client'

import { DictionaryContext } from '@/providers/dictionary.provider'
import { useContext } from 'react'

export const useDictionary = () => useContext(DictionaryContext)
