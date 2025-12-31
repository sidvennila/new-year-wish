"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const emojis = ["🐱", "🐵", "🧸", "💖", "⭐", "🎈", "🎉", "🌙"]
const cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5)

export function MemoryGame() {
  const [flipped, setFlipped] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [gameCards, setGameCards] = useState(cards)

  useEffect(() => {
    if (flipped.length === 2) {
      setMoves(moves + 1)
      const [first, second] = flipped
      if (gameCards[first] === gameCards[second]) {
        setMatched([...matched, first, second])
      }
      setTimeout(() => setFlipped([]), 800)
    }
  }, [flipped])

  const handleClick = (index: number) => {
    if (flipped.length < 2 && !flipped.includes(index) && !matched.includes(index)) {
      setFlipped([...flipped, index])
    }
  }

  const resetGame = () => {
    setGameCards([...emojis, ...emojis].sort(() => Math.random() - 0.5))
    setFlipped([])
    setMatched([])
    setMoves(0)
  }

  return (
    <Card className="bg-card shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-2xl">
          <span className="flex items-center gap-2">
            <span>🎴</span> Memory Match
          </span>
          <span className="text-sm font-normal text-muted-foreground">Moves: {moves}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {matched.length === gameCards.length ? (
          <div className="text-center space-y-6 py-8">
            <div className="text-6xl">🎊</div>
            <div>
              <p className="text-2xl font-bold mb-2">You Won!</p>
              <p className="text-lg text-muted-foreground">Completed in {moves} moves!</p>
            </div>
            <Button onClick={resetGame} size="lg">
              Play Again
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-3">
            {gameCards.map((emoji, index) => (
              <button
                key={index}
                onClick={() => handleClick(index)}
                className={`
                  aspect-square rounded-xl text-3xl font-bold transition-all duration-300
                  ${
                    flipped.includes(index) || matched.includes(index)
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80"
                  }
                `}
              >
                {flipped.includes(index) || matched.includes(index) ? emoji : "?"}
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
