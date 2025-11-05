import Link from 'next/link'
import { Button } from '../button'
import { getDictionary } from '@/get-dictionary'
import { convertLocaleLink } from '@/utils/link'

export const MarketingSection: React.FC<ILangParam> = async ({ lang }) => {
  const dictionary = await getDictionary(lang)

  return (
    <div className="mx-auto max-w-[720px] w-full px-3 text-center mt-20">
      <p className="font-bold text-xl">{dictionary.home.marketing.title}</p>
      <p className="text-gray-500 font-medium mt-5 leading-8">
        {dictionary.home.marketing.description}
      </p>
      <div className="mt-5">
        <Link href={convertLocaleLink('/panel', lang)}>
          <Button variant="ghost">{dictionary.home.marketing.btnLabel}</Button>
        </Link>
      </div>
    </div>
  )
}
