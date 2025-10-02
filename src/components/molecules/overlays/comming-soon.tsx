import { HiOutlineRocketLaunch } from 'react-icons/hi2'
import { Button } from '../button'

export const CommingSoon: React.FC<IChildren> = ({ children }) => {
  return (
    <div className="relative w-full">
      <div className="absolute w-full h-full bg-gray-600/10 backdrop-blur-xs z-50 rounded-xl flex items-center justify-center">
        <Button
          variant="ghost"
          color="gray"
          className="text-md sm:text-xl flex gap-x-2 items-center"
        >
          <span>به‌زودی این بخش راه‌اندازی می‌شود</span>
          <HiOutlineRocketLaunch className="w-6 h-6 sm:w-8 sm:h-8" />
        </Button>
      </div>
      {children}
    </div>
  )
}
