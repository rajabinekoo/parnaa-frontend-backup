import Link from 'next/link'
import { twMerge } from 'tailwind-merge'

import { directions } from '@/i18n-config'
import { getDictionary } from '@/get-dictionary'
import { convertLocaleLink } from '@/utils/link'
import { AppLogo } from '@/components/atoms/app-logo'

export const Footer: React.FC<ILangParam> = async ({ lang }) => {
  const dictionary = await getDictionary(lang)

  return (
    <footer className="bg-gray-100 w-full mt-20">
      <section className="w-full pb-5 pt-10 flex flex-col sm:flex-row justify-start px-3 container mx-auto max-w-[1200px] items-center">
        <div className="flex sm:hidden flex-col items-center justify-center gap-3 w-[280px] mb-10">
          <AppLogo className="w-[180px] h-[172px]" />
          <p className="font-semibold text-sm">
            {dictionary.home.footer.title}
          </p>
        </div>
        <div className="flex flex-wrap sm:flex-nowrap space-y-10 px-5 sm:px-2 md:px-0">
          {dictionary.home.footer.columns.map((c, i) => (
            <div
              key={i}
              className={twMerge(
                'space-y-4',
                directions[lang] === 'ltr'
                  ? 'mr-5 sm:mr-10 md:mr-20'
                  : 'ml-5 sm:ml-10 md:ml-20'
              )}
            >
              <p className="font-semibold mb-7">{c.title}</p>
              {c.items.map((item, i2) => (
                <Link
                  key={i2}
                  className="hover:underline block"
                  href={convertLocaleLink(item.link, lang)}
                >
                  <p>{item.label}</p>
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="hidden sm:flex flex-col items-center justify-center gap-3 w-[280px] ms-auto">
          <AppLogo className="w-[180px] h-[172px]" />
          <p className="font-semibold text-sm">
            {dictionary.home.footer.title}
          </p>
        </div>
      </section>
      <hr className="border-gray-200" />
      <section className="text-xs sm:text-small text-center overflow-x-auto overflow-y-hidden text-nowrap whitespace-nowrap text-gray-500 py-4 px-3">
        <p>{dictionary.home.footer.caption}</p>
      </section>
    </footer>
  )
}
