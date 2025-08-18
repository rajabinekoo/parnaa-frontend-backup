import { ButtonHTMLAttributes, DetailedHTMLProps } from 'react'
import { twMerge } from 'tailwind-merge'

type Color = 'primary' | 'secondary'
type Variant = 'outline' | 'contains' | 'ghost'

const styles: Record<Color, Record<Variant, string>> = {
  primary: {
    contains: twMerge(
      'rounded-md bg-primary-500 px-3 py-2 font-semibold',
      'text-white shadow-xs hover:bg-primary-600 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-primary-500'
    ),
    outline: twMerge(
      'rounded-md border border-primary-500 px-3 py-2 font-semibold',
      'text-primary-500 hover:bg-primary-50 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-primary-500'
    ),
    ghost: twMerge(
      'rounded-md px-3 py-2 font-semibold',
      'text-primary-500 hover:bg-primary-50 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-primary-500'
    ),
  },
  secondary: {
    contains: twMerge(
      'rounded-md bg-secondary-500 px-3 py-2 font-semibold',
      'text-white shadow-xs hover:bg-secondary-600 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-secondary-500'
    ),
    outline: twMerge(
      'rounded-md border border-secondary-500 px-3 py-2 font-semibold',
      'text-secondary-500 hover:bg-secondary-50 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-secondary-500'
    ),
    ghost: twMerge(
      'rounded-md px-3 py-2 font-semibold',
      'text-secondary-500 hover:bg-secondary-50 focus-visible:outline-2',
      'focus-visible:outline-offset-2 focus-visible:outline-secondary-500'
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
    <button className={twMerge(styles[color][variant], className)} {...props}>
      {children}
    </button>
  )
}
