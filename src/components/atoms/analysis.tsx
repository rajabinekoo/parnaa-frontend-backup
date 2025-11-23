import { CgSpinner } from 'react-icons/cg'
import { useDictionary } from '@/hooks/use-dictionary'

export const AnalysisLoading = () => {
  const { dictionary } = useDictionary()

  return (
    <div className="space-y-6">
      <div className="flex flex-nowrap line-clamp-1 items-center gap-2">
        <CgSpinner className="w-7 h-7 animate-spin" />
        <p>{dictionary.analysis.loadingMessage}</p>
      </div>
      <div className="space-y-3">
        <div className="max-w-[200px] w-full h-[20px] bg-gray-300 animate-pulse rounded-lg"></div>
        <div className="max-w-[150px] w-full h-[20px] bg-gray-300 animate-pulse rounded-lg"></div>
        <div className="max-w-[300px] w-full h-[20px] bg-gray-300 animate-pulse rounded-lg"></div>
        <div className="max-w-[250px] w-full h-[20px] bg-gray-300 animate-pulse rounded-lg"></div>
        <div className="max-w-[400px] w-full h-[20px] bg-gray-300 animate-pulse rounded-lg"></div>
      </div>
    </div>
  )
}
