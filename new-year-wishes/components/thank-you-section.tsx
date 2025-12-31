"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Heart, Sparkles, Star } from "lucide-react"

export function ThankYouSection() {
  return (
    <section className="relative z-10 px-4 py-20 md:py-32">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center gap-4 mb-6">
            <div className="text-5xl animate-bounce-soft">💕</div>
            <div className="text-5xl animate-bounce-soft" style={{ animationDelay: "0.2s" }}>
              💖
            </div>
            <div className="text-5xl animate-bounce-soft" style={{ animationDelay: "0.4s" }}>
              💝
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-8 md:text-6xl text-balance">Thank You for Being YOU!</h2>
        </div>

        <Card className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-2 shadow-2xl">
          <CardContent className="p-8 md:p-12 space-y-6">
            <div className="flex items-start gap-4">
              <Heart className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg leading-relaxed">
                Thank you for being the most amazing friend anyone could ask for. You've made this year so incredibly
                special with your presence, your laughter, and your unwavering support.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Sparkles className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
              <p className="text-lg leading-relaxed">
                Thank you for accepting me exactly as I am – weird quirks and all! For being there during my worst days
                and celebrating with me during my best ones. For the late-night talks, the spontaneous adventures, and
                every single moment in between.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Star className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
              <p className="text-lg leading-relaxed">
                Thank you for making life more colorful, more fun, and infinitely more meaningful. I'm so grateful that
                the universe brought us together, and I can't wait to create even more incredible memories with you in
                2025!
              </p>
            </div>

            <div className="border-t border-border pt-6 mt-8">
              <p className="text-2xl font-bold text-center mb-4 text-primary">
                Here's to another year of friendship! 🥂
              </p>
              <p className="text-center text-muted-foreground italic">
                May 2025 bring us even more laughter, adventures, and unforgettable moments together.
              </p>
            </div>

            <div className="text-center pt-6">
              <p className="text-3xl font-bold mb-2">I love you, bestie! 💕✨</p>
              <p className="text-lg text-muted-foreground">Forever grateful for your friendship! 🎊</p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center">
          <div className="flex justify-center gap-2 flex-wrap text-4xl animate-pulse-glow">
            <span>🎉</span>
            <span>🎊</span>
            <span>✨</span>
            <span>💖</span>
            <span>🎈</span>
            <span>🌟</span>
            <span>🎆</span>
            <span>💝</span>
          </div>
        </div>
      </div>
    </section>
  )
}
