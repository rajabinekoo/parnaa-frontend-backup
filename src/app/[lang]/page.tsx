import { Footer } from '@/components/molecules/landing/footer'
import { LandingBanner } from '@/components/molecules/landing/banner'
import { FeaturesSection } from '@/components/molecules/landing/features'
import { SecuritySection } from '@/components/molecules/landing/security'
import { MarketingSection } from '@/components/molecules/landing/marketing'
import {
  Roadmap1,
  Roadmap2,
  Roadmap3,
} from '@/components/molecules/landing/roadmaps'
import { getDictionary } from '@/get-dictionary'

export default async function Home({params}: IPageProps<ILangParam>) {
  const {lang} = await params
  const dictionary = await getDictionary(lang);
  
  return (
    <main className="pt-25">
      <LandingBanner />
      <div className="mt-20 px-5 container max-w-[1200px] mx-auto">
        <p className="font-bold text-lg sm:text-xl mb-10 lg:mb-0">
          {dictionary.home.banner}
        </p>
        <div className="space-y-20 sm:space-y-10 md:space-y-15">
          <Roadmap1 />
          <Roadmap2 />
          <Roadmap3 />
        </div>
      </div>
      <SecuritySection />
      <FeaturesSection />
      <MarketingSection />
      <Footer />
    </main>
  )
}
