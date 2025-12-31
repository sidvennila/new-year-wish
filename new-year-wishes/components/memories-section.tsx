"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Heart } from "lucide-react"

const memories = [
  {
    title: "Late Night Adventures",
    description:
      "Remember all those times we stayed up until 3 AM talking about literally everything? From deep conversations to the silliest jokes!",
    emoji: "🌙",
  },
  {
    title: "Food Adventures",
    description:
      "Our never-ending quest to try every restaurant in town! And those spontaneous ice cream runs at midnight? Best decision ever!",
    emoji: "🍕",
  },
  {
    title: "Inside Jokes Galore",
    description:
      "We have SO many inside jokes that nobody else understands. And honestly, that makes them even more special!",
    emoji: "😂",
  },
  {
    title: "Support Through Everything",
    description:
      "Through ups and downs, you were always there. Thank you for being my rock, my cheerleader, and my partner in crime!",
    emoji: "🤗",
  },
  {
    title: "Random Adventures",
    description:
      'Those spontaneous plans that turned into the best memories! "Want to go on a road trip?" "YES!" No planning, just vibes!',
    emoji: "🚗",
  },
  {
    title: "Being Weird Together",
    description:
      "The comfort of being our absolute weirdest selves around each other. No judgment, just pure acceptance and love!",
    emoji: "🦄",
  },
]

export function MemoriesSection() {
  return (
    <section id="memories" className="relative z-10 px-4 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 animate-bounce-soft">
            <div className="text-6xl">📸</div>
          </div>
          <h2 className="text-4xl font-bold mb-4 md:text-6xl text-balance">Our Amazing Memories</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            This year was filled with so many incredible moments together. Here are just a few highlights!
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {memories.map((memory, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {memory.emoji}
                </div>
                <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                  {memory.title}
                  <Heart className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-muted-foreground leading-relaxed">{memory.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
