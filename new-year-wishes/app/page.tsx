"use client"

import { HeroSection } from "@/components/hero-section"
import { MemoriesSection } from "@/components/memories-section"
import { QuotesSection } from "@/components/quotes-section"
import { GamesSection } from "@/components/games-section"
import { MusicSection } from "@/components/music-section"
import { ThankYouSection } from "@/components/thank-you-section"
import { FloatingElements } from "@/components/floating-elements"

export default function NewYearWishesPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <FloatingElements />
      <HeroSection />
      <MemoriesSection />
      <QuotesSection />
      <GamesSection />
      <MusicSection />
      <ThankYouSection />
    </main>
  )
}
