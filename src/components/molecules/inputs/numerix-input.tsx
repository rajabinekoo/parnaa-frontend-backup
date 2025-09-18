'use client'

import { Input } from './input'
import { convertToEnglishDigits } from '@/utils/tools/persianNumber'

export const NumericInput: React.FC<IInputProps> = ({ onChange, ...props }) => {
  delete props.type

  const defaultOnChange: React.ChangeEventHandler<HTMLInputElement> = (
    event
  ) => {
    if (!!onChange) {
      event.target.value = convertToEnglishDigits(event.target.value)
      onChange(event)
    }
  }

  return <Input onChange={defaultOnChange} {...props} />
}
