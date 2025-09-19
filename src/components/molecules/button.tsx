import { ButtonHTMLAttributes, DetailedHTMLProps } from 'react'
import { twMerge } from 'tailwind-merge'

type Color = 'primary' | 'secondary' | 'gray' | 'danger'
type Variant = 'outline' | 'contains' | 'ghost' | 'link'

const styles: Record<Color, Record<Variant, string>> = {
  primary: {
    contains: twMerge(
      'rounded-lg bg-primary-500 px-3 py-2 font-semibold',
      'text-white shadow-xs hover:bg-primary-600 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-primary-500',
      'disabled:bg-primary-500 disabled:cursor-not-allowed disabled:opacity-70'
    ),
    outline: twMerge(
      'rounded-lg border border-primary-500 px-3 py-2 font-semibold',
      'text-primary-500 hover:bg-primary-50 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-primary-500',
      'disabled:border-primary-300 disabled:text-primary-300 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    ghost: twMerge(
      'rounded-lg px-3 py-2 font-semibold bg-primary-100 hover:bg-primary-200/50',
      'text-primary-500 hover:text-primary-600 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-primary-500',
      'disabled:bg-primary-50 disabled:text-primary-300 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    link: twMerge(
      'px-3 py-2 font-semibold bg-transparent',
      'text-primary-500 hover:text-primary-600 hover:underline',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500',
      'disabled:text-primary-300 disabled:cursor-not-allowed disabled:no-underline'
    ),
  },
  secondary: {
    contains: twMerge(
      'rounded-lg bg-secondary-500 px-3 py-2 font-semibold',
      'text-white shadow-xs hover:bg-secondary-600 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-secondary-500',
      'disabled:bg-secondary-300 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    outline: twMerge(
      'rounded-lg border border-secondary-500 px-3 py-2 font-semibold',
      'text-secondary-500 hover:bg-secondary-50 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-secondary-500',
      'disabled:border-secondary-300 disabled:text-secondary-300 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    ghost: twMerge(
      'rounded-lg px-3 py-2 font-semibold',
      'text-secondary-500 hover:bg-secondary-50 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-secondary-500',
      'disabled:text-secondary-300 disabled:bg-secondary-50 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    link: twMerge(
      'px-3 py-2 font-semibold bg-transparent',
      'text-secondary-500 hover:text-secondary-600 hover:underline',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-500',
      'disabled:text-secondary-300 disabled:cursor-not-allowed disabled:no-underline'
    ),
  },
  gray: {
    contains: twMerge(
      'rounded-lg bg-gray-500 px-3 py-2 font-semibold',
      'text-white shadow-xs hover:bg-gray-600 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-gray-500',
      'disabled:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    outline: twMerge(
      'rounded-lg border border-gray-500 px-3 py-2 font-semibold',
      'text-gray-500 hover:bg-gray-50 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-gray-500',
      'disabled:border-gray-300 disabled:text-gray-300 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    ghost: twMerge(
      'rounded-lg px-3 py-2 font-semibold bg-gray-200',
      'text-gray-800 hover:bg-gray-300 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-gray-500',
      'disabled:text-gray-300 disabled:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    link: twMerge(
      'px-3 py-2 font-semibold bg-transparent',
      'text-gray-500 hover:text-gray-600 hover:underline',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500',
      'disabled:text-gray-300 disabled:cursor-not-allowed disabled:no-underline'
    ),
  },
  danger: {
    contains: twMerge(
      'rounded-lg bg-red-500 px-3 py-2 font-semibold',
      'text-white shadow-xs hover:bg-red-600 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-red-500',
      'disabled:bg-red-300 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    outline: twMerge(
      'rounded-lg border border-red-500 px-3 py-2 font-semibold',
      'text-red-500 hover:bg-red-50 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-red-500',
      'disabled:border-red-300 disabled:text-red-300 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    ghost: twMerge(
      'rounded-lg px-3 py-2 font-semibold bg-red-100 hover:bg-danger-200/50',
      'text-red-600 focus-visible:outline-2 hover:bg-danger-200',
      'focus-visible:outline-offset-2 focus-visible:outline-red-500',
      'disabled:text-red-300 disabled:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60'
    ),
    link: twMerge(
      'px-3 py-2 font-semibold bg-transparent',
      'text-red-500 hover:text-red-600 hover:underline',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500',
      'disabled:text-red-300 disabled:cursor-not-allowed disabled:no-underline'
    ),
  },
}

interface IButtonProps
  extends DetailedHTMLProps<
    ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  variant?: Variant
  color?: Color
}

export const Button: React.FC<IButtonProps> = ({
  className,
  children,
  variant = 'contains',
  color = 'primary',
  ...props
}) => {
  return (
    <button
      className={twMerge(styles[color][variant], 'cursor-pointer', className)}
      {...props}
    >
      {children}
    </button>
  )
}
