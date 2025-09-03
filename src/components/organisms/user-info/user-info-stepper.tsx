'use client'

import { useContext } from 'react'
import { IoChevronBack, IoChevronForward } from 'react-icons/io5'

import { Button } from '@/components/molecules/button'
import { UserInfoContext } from '@/providers/user-info.provider'

interface IStep {
  id: string
  name: string
  href: string
  index: number
}

const steps: Array<IStep> = [
  {
    id: 'مرحله 1',
    name: 'اطلاعات شخصی',
    href: '/user-info?step=1',
    index: 1,
  },
  {
    id: 'مرحله 2',
    name: 'اطلاعات فیزیکی',
    href: '/user-info?step=2',
    index: 2,
  },
  {
    id: 'مرحله 3',
    name: 'آزمایش ها',
    href: '/user-info?step=3',
    index: 3,
  },
]

const ActiveStep: React.FC<IStep> = (step) => {
  return (
    <div className="group flex flex-col border-primary-500 py-2 pl-4 hover:border-primary-800 border-t-4 border-l-0 md:pt-4 md:pb-0 md:pl-0">
      <span className="text-sm font-medium text-primary-600 group-hover:text-primary-800">
        {step.id}
      </span>
      <span className="text-sm font-medium">{step.name}</span>
    </div>
  )
}

const DeactivateStep: React.FC<IStep> = (step) => {
  return (
    <div className="group flex flex-col border-gray-200 py-2 pl-4 hover:border-gray-300 border-t-4 border-l-0 md:pt-4 md:pb-0 md:pl-0">
      <span className="text-sm font-medium text-gray-500 group-hover:text-gray-700">
        {step.id}
      </span>
      <span className="text-sm font-medium">{step.name}</span>
    </div>
  )
}

export const UserInfoStepper: React.FC = () => {
  const { stepIndex } = useContext(UserInfoContext)
  return (
    <nav aria-label="Progress">
      <ol
        role="list"
        className="space-y-4 flex space-x-2 md:space-y-0 md:space-x-8"
      >
        {steps.map((step) => (
          <li key={step.name} className="flex-1">
            {stepIndex >= step.index ? (
              <ActiveStep {...step} />
            ) : (
              <DeactivateStep {...step} />
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

interface IStepperButtonsProps {
  stepIndex: number
  totalSteps: number
  disabled?: boolean
  onClickPrevious?: () => void
}

export const StepperButtons: React.FC<IStepperButtonsProps> = ({
  stepIndex,
  totalSteps,
  onClickPrevious,
  disabled = false,
}) => {
  return (
    <div className="space-y-3 flex gap-3 sm:gap-4 justify-between sm:flex-nowrap mt-12 text-small sm:text-normal">
      {stepIndex > 1 && (
        <Button
          type="button"
          variant="ghost"
          disabled={disabled}
          onClick={onClickPrevious}
          className="font-semibold w-full flex flex-nowrap items-center gap-2 justify-center h-[40px] w-[180px]"
        >
          <IoChevronForward />
          <span>مرحله قبلی</span>
        </Button>
      )}
      {stepIndex < totalSteps && (
        <Button
          type="submit"
          disabled={disabled}
          className="font-semibold w-full flex flex-nowrap items-center gap-2 justify-center h-[40px] w-[180px]"
        >
          <span>مرحله بعدی</span>
          <IoChevronBack />
        </Button>
      )}
      {stepIndex === totalSteps && (
        <Button
          type="submit"
          disabled={disabled}
          className="font-semibold w-full flex flex-nowrap items-center gap-2 justify-center h-[40px] w-[180px]"
        >
          <span>ثبت نهایی</span>
          <IoChevronBack />
        </Button>
      )}
    </div>
  )
}
