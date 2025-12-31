"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function HeroSection() {
  const [showFireworks, setShowFireworks] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowFireworks(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center px-4 py-20">
      <div className="max-w-4xl text-center">
        {showFireworks && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-8xl animate-ping opacity-20">🎆</div>
          </div>
        )}

        <div className="mb-8 inline-block animate-bounce-soft">
          <div className="text-8xl">🎊</div>
        </div>

        <h1 className="mb-6 text-6xl font-bold leading-tight text-balance md:text-8xl">Happy New Year 2025!</h1>

        <div className="mb-8 text-2xl text-balance md:text-4xl text-primary font-semibold">
          To My Bestttttttttteeeeeesssssssstttttttttttttt Friend! 💕
        </div>

        <p className="mb-12 text-lg text-balance leading-relaxed text-muted-foreground md:text-xl max-w-2xl mx-auto">
          As we step into this brand new year together, I wanted to create something special just for you. This is a
          celebration of our incredible friendship, the memories we've made, and all the adventures yet to come! ✨
        </p>

        <Button
          size="lg"
          className="text-lg px-8 py-6 rounded-full"
          onClick={() => {
            document.getElementById("memories")?.scrollIntoView({ behavior: "smooth" })
          }}
        >
          <Sparkles className="mr-2 h-5 w-5" />
          Let's Celebrate Our Friendship!
        </Button>
      </div>
    </section>
  )
}
