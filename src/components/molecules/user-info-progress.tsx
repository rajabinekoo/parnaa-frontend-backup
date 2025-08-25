import Link from 'next/link'

interface IStep {
  id: string
  name: string
  href: string
  index: number
}

interface IUserInfoProgressProps {
  stepIndex: number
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
    <Link
      href={step.href}
      className="group flex flex-col border-l-4 border-indigo-600 py-2 pl-4 hover:border-indigo-800 md:border-t-4 md:border-l-0 md:pt-4 md:pb-0 md:pl-0"
    >
      <span className="text-sm font-medium text-indigo-600 group-hover:text-indigo-800">
        {step.id}
      </span>
      <span className="text-sm font-medium">{step.name}</span>
    </Link>
  )
}

const DeactivateStep: React.FC<IStep> = (step) => {
  return (
    <Link
      href={step.href}
      className="group flex flex-col border-l-4 border-gray-200 py-2 pl-4 hover:border-gray-300 md:border-t-4 md:border-l-0 md:pt-4 md:pb-0 md:pl-0"
    >
      <span className="text-sm font-medium text-gray-500 group-hover:text-gray-700">
        {step.id}
      </span>
      <span className="text-sm font-medium">{step.name}</span>
    </Link>
  )
}

export const UserInfoProgress: React.FC<IUserInfoProgressProps> = ({
  stepIndex,
}) => {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="space-y-4 md:flex md:space-y-0 md:space-x-8">
        {steps.map((step) => (
          <li key={step.name} className="md:flex-1">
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
