import { getDictionary } from '@/get-dictionary'
import { Footer } from '@/components/molecules/landing/footer'
import { LandingBanner } from '@/components/molecules/landing/banner'
import { FeaturesSection } from '@/components/molecules/landing/features'
import { SecuritySection } from '@/components/molecules/landing/security'
import { MarketingSection } from '@/components/molecules/landing/marketing'
import { Roadmap1, Roadmap2 } from '@/components/molecules/landing/roadmaps'

export default async function Home({ params }: IPageProps<ILangParam>) {
  const { lang } = await params
  const dictionary = await getDictionary(lang)

  return (
    <main className="pt-25">
      <LandingBanner lang={lang} />
      <div className="mt-20 px-5 container max-w-[1200px] mx-auto">
        <p className="font-bold text-lg sm:text-xl mb-10 lg:mb-0">
          {dictionary.home.roadmap.title}
        </p>
        <div className="space-y-20 sm:space-y-10 md:space-y-15">
          {dictionary.home.roadmap.list.map((el, index) =>
            el.type === 1 ? (
              <Roadmap1
                key={index}
                title={el.title}
                imageSrc={el.imageSrc}
                description={el.description}
              />
            ) : (
              <Roadmap2
                key={index}
                title={el.title}
                imageSrc={el.imageSrc}
                description={el.description}
              />
            )
          )}
        </div>
      </div>
      <SecuritySection lang={lang} />
      <FeaturesSection lang={lang} />
      <MarketingSection lang={lang} />
      <Footer lang={lang} />
    </main>
  )
}
