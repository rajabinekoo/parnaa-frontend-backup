'use client'

import { createContext, useState } from 'react'

interface IModelContext {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  closingDisabled: boolean
  setClosingDisabled: React.Dispatch<React.SetStateAction<boolean>>
}

export const ModalContext = createContext<IModelContext>({
  open: false,
  setOpen: () => undefined,
  closingDisabled: false,
  setClosingDisabled: () => undefined,
})

export const ModalProvider: React.FC<IChildren> = ({ children }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [closingDisabled, setClosingDisabled] = useState<boolean>(true)

  const setModalOpen: React.Dispatch<React.SetStateAction<boolean>> = (
    value
  ) => {
    if (!value && closingDisabled) return
    else if (!value && !closingDisabled) setOpen(false)
    else setOpen(value)
  }

  return (
    <ModalContext.Provider
      value={{
        open,
        setOpen: setModalOpen,
        closingDisabled,
        setClosingDisabled,
      }}
    >
      {children}
    </ModalContext.Provider>
  )
}
