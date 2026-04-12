import HeroSection from '../components/homepage/HeroSection'
import WhatYouGetSection from '../components/homepage/WhatYouGetSection'
import RecipeSearchSection from '../components/homepage/RecipeSearchSection'

export default function Homepage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10" id="home">
      <HeroSection />
      <WhatYouGetSection />
      <RecipeSearchSection />
    </main>
  )
}
