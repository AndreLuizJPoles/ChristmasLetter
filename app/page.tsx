import { Suspense } from 'react'

import { HomeHero } from '@/components/home/home-hero'
import { SavedLetterBanner } from '@/components/home/saved-letter-banner'

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col justify-center gap-8 py-4 sm:py-8">
      <HomeHero />
      <Suspense fallback={null}>
        <SavedLetterBanner />
      </Suspense>
    </div>
  )
}
