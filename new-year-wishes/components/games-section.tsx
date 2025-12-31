"use client"

import { TriviaGame } from "@/components/games/trivia-game"
import { MemoryGame } from "@/components/games/memory-game"

export function GamesSection() {
  return (
    <section className="relative z-10 px-4 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 animate-wiggle">
            <div className="text-6xl">🎮</div>
          </div>
          <h2 className="text-4xl font-bold mb-4 md:text-6xl text-balance">Let's Play Together!</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Because what's a celebration without some fun games? Test your memory and recall our friendship moments!
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <TriviaGame />
          <MemoryGame />
        </div>
      </div>
    </section>
  )
}
