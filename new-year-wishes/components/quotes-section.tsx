"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Quote, Sparkles } from "lucide-react"

const quotes = [
  {
    text: "A true friend is someone who sees the pain in your eyes while everyone else believes the smile on your face.",
    author: "Unknown",
  },
  {
    text: "Good friends are like stars. You don't always see them, but you know they're always there.",
    author: "Unknown",
  },
  {
    text: "Friendship isn't about who you've known the longest. It's about who walked into your life and said 'I'm here for you' and proved it.",
    author: "Unknown",
  },
  {
    text: "A sweet friendship refreshes the soul.",
    author: "Proverbs 27:9",
  },
  {
    text: "In the cookie of life, friends are the chocolate chips.",
    author: "Salman Rushdie",
  },
  {
    text: "True friendship multiplies the good in life and divides its evils.",
    author: "Baltasar Gracian",
  },
]

export function QuotesSection() {
  const [currentQuote, setCurrentQuote] = useState(0)

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % quotes.length)
  }

  return (
    <section className="relative z-10 px-4 py-20 md:py-32 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 animate-pulse-glow">
            <div className="text-6xl">💭</div>
          </div>
          <h2 className="text-4xl font-bold mb-4 md:text-6xl text-balance">Words That Remind Me of Us</h2>
        </div>

        <Card className="relative overflow-hidden bg-card shadow-2xl">
          <div className="absolute top-4 left-4 text-primary/20">
            <Quote className="h-16 w-16" />
          </div>
          <CardContent className="p-8 md:p-12 relative z-10">
            <blockquote className="text-2xl md:text-3xl font-medium text-center mb-6 text-balance leading-relaxed">
              "{quotes[currentQuote].text}"
            </blockquote>
            <p className="text-center text-lg text-muted-foreground mb-8">— {quotes[currentQuote].author}</p>
            <div className="flex justify-center">
              <Button onClick={nextQuote} size="lg" className="rounded-full">
                <Sparkles className="mr-2 h-4 w-4" />
                Next Quote
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
