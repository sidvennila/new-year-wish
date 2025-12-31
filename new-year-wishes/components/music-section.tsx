"use client"

import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Pause, Music } from "lucide-react"

export function MusicSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <section className="relative z-10 px-4 py-20 md:py-32 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block mb-4 animate-bounce-soft">
            <div className="text-6xl">🎵</div>
          </div>
          <h2 className="text-4xl font-bold mb-4 md:text-6xl text-balance">A Song Dedicated to You</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            "Tenu Sang Rakhna" - because I always want to keep you close, my dear friend! 💕
          </p>
        </div>

        <Card className="bg-card shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="h-32 w-32 rounded-full bg-primary/30 flex items-center justify-center animate-pulse-glow">
                <Music className="h-16 w-16 text-primary" />
              </div>
            </div>
          </div>
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Tenu Sang Rakhna</h3>
            <p className="text-muted-foreground mb-6">A beautiful song that reminds me of our friendship</p>

            <Button size="lg" onClick={togglePlay} className="rounded-full px-8">
              {isPlaying ? (
                <>
                  <Pause className="mr-2 h-5 w-5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="mr-2 h-5 w-5" />
                  Play Song
                </>
              )}
            </Button>

            {/* Note: In a real implementation, you would add the actual audio source */}
            <audio ref={audioRef} loop>
              <source src="/tenu-sang-rakhna.mp3" type="audio/mpeg" />
            </audio>

            <div className="mt-8 p-4 bg-muted/50 rounded-xl">
              <p className="text-sm text-muted-foreground italic leading-relaxed">
                "Tenu sang rakhna, tenu sang rakhna
                <br />
                Har dum har pal tenu sang rakhna..."
                <br />
                <br />
                Just like this song, I want to keep you in my life forever! 💝
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
