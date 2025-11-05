import Image from 'next/image'
import { twMerge } from 'tailwind-merge'
import { getDictionary } from '@/get-dictionary'

export const FeaturesSection: React.FC<ILangParam> = async ({ lang }) => {
  const dictionary = await getDictionary(lang)

  return (
    <div className="px-3 mt-30 container mx-auto max-w-[1200px]">
      <p className="font-bold text-xl">{dictionary.home.features.title}</p>
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6 mt-10">
        {dictionary.home.features.list.map((el, index) => (
          <div
            key={index}
            className="border border-gray-200 p-7 space-y-3 rounded-lg"
          >
            <div className={twMerge('relative', el.imageSize)}>
              <Image
                src={el.imageSrc}
                alt="Background"
                fill
                className="object-cover"
                priority
                sizes="100%"
              />
            </div>
            <p className="font-semibold text-lg pt-2">{el.title}</p>
            <p className="font-medium text-sm text-gray-500">
              {el.description}
            </p>
          </div>
        ))}
      </section>
    </div>
  )
}
