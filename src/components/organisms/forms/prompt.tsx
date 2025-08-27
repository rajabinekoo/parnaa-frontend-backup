'use client'

import { useContext } from 'react'
import { FaPlus } from 'react-icons/fa6'
import { FiArrowUp } from 'react-icons/fi'

import { Modal } from '@/components/molecules/modal'
import { Button } from '@/components/molecules/button'
import { DocumentsSelector } from '@/components/organisms/documents/documents-selector'
import { ModalContext, ModalProvider } from '@/providers/modal.provider'
import { PromptCategories } from '@/components/molecules/prompt-categories'

const SelectFile: React.FC = () => {
  const { setOpen } = useContext(ModalContext)
  return (
    <Button
      type="button"
      variant="outline"
      className="px-2 py-2"
      onClick={() => setOpen(true)}
    >
      <FaPlus className="w-6 h-6" />
    </Button>
  )
}

export const Prompt: React.FC = () => {
  return (
    <section className="bg-white px-4 py-5 rounded-xl shadow-prompt mt-10 w-full space-y-4">
      <PromptCategories />
      <div className="bg-gray-50 px-3 py-2 rounded-lg flex flex-nowrap items-center gap-2">
        <ModalProvider>
          <SelectFile />
          <Modal title="انتخاب فایل">
            <p className="text-small font-medium text-right mb-3">
              برای انتخاب فایل‌ها، روی آن‌ها کلیک کنید.
            </p>
            <DocumentsSelector />
          </Modal>
        </ModalProvider>
        <input
          className="placeholder:text-gray-400 px-2 py-3 focus:outline-none w-full"
          placeholder="تایپ کنید ..."
        />
        <Button className="px-2 py-2">
          <FiArrowUp className="w-6 h-6" />
        </Button>
      </div>
    </section>
  )
}
