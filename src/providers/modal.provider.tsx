import { createContext, useState } from 'react'

interface IModelContext {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export const ModalContext = createContext<IModelContext>({
  open: false,
  setOpen: () => undefined,
})

export const ModalProvider: React.FC<IChildren> = ({ children }) => {
  const [open, setOpen] = useState<boolean>(false)

  return (
    <ModalContext.Provider value={{ open, setOpen }}>
      {children}
    </ModalContext.Provider>
  )
}
