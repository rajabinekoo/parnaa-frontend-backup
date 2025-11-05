import Image from 'next/image'
import Link from 'next/link'
import { twMerge } from 'tailwind-merge'

import { Button } from '../button'
import { getDictionary } from '@/get-dictionary'
import { convertLocaleLink } from '@/utils/link'

export const LandingBanner: React.FC<ILangParam> = async ({ lang }) => {
  const dictionary = await getDictionary(lang)

  return (
    <section className="px-2">
      <div className="relative w-full max-w-5xl mx-auto rounded-xl overflow-hidden aspect-banner-xs sm:aspect-banner-sm md:aspect-banner-lg">
        <Image
          src="/landing/banner.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={twMerge(
              'flex flex-col items-center justify-center',
              'bg-gray-600/10 backdrop-blur-sm rounded-xl p-6 shadow-lg text-center'
            )}
          >
            <h2 className="text-white text-xl font-bold">
              {dictionary.home.banner.title}
            </h2>
            <p className="text-white/80 mt-3 max-w-[400px] font-semibold sm:font-medium text-small sm:text-md leading-7">
              {dictionary.home.banner.description}
            </p>
            <div className="mt-5 text-small sm:text-md">
              <Link href={convertLocaleLink('/panel', lang)}>
                <Button>{dictionary.home.banner.btnLabel}</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
