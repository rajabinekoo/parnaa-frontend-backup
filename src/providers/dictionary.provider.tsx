'use client'

import { createContext } from 'react'
import { Dictionary } from '@/get-dictionary'

interface IDictionaryContext {
  locale: Locale
  direction: 'ltr' | 'rtl'
  dictionary: Dictionary
}

export const DictionaryContext = createContext<IDictionaryContext>({
  locale: 'en',
  direction: 'rtl',
  dictionary: {} as unknown as Dictionary,
})

export const DictionaryProvider: React.FC<IDictionaryContext & IChildren> = ({
  dictionary,
  direction,
  children,
  locale,
}) => (
  <DictionaryContext.Provider value={{ dictionary, direction, locale }}>
    {children}
  </DictionaryContext.Provider>
)
