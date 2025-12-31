"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle } from "lucide-react"

const questions = [
  {
    question: "What's our favorite thing to do together?",
    options: ["Shopping", "Eating out", "Watching movies", "All of the above!"],
    correct: 3,
  },
  {
    question: "How do we usually greet each other?",
    options: ["Hey!", "Heyyyyy bestieee!", "Yo", "Hello"],
    correct: 1,
  },
  {
    question: "What time do our best conversations happen?",
    options: ["Morning", "Afternoon", "Late night", "Anytime!"],
    correct: 2,
  },
]

export function TriviaGame() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index)
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1)
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
      } else {
        setShowResult(true)
      }
    }, 1000)
  }

  const resetGame = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
    setSelectedAnswer(null)
  }

  return (
    <Card className="bg-card shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <span>🧠</span> Friendship Trivia
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!showResult ? (
          <div className="space-y-6">
            <div className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </div>
            <p className="text-lg font-medium text-balance">{questions[currentQuestion].question}</p>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  variant={
                    selectedAnswer === null
                      ? "outline"
                      : index === questions[currentQuestion].correct
                        ? "default"
                        : selectedAnswer === index
                          ? "destructive"
                          : "outline"
                  }
                  className="w-full justify-start text-left h-auto py-3 px-4"
                >
                  <span className="flex items-center gap-2 w-full">
                    {option}
                    {selectedAnswer !== null && index === questions[currentQuestion].correct && (
                      <CheckCircle2 className="h-5 w-5 ml-auto" />
                    )}
                    {selectedAnswer === index && index !== questions[currentQuestion].correct && (
                      <XCircle className="h-5 w-5 ml-auto" />
                    )}
                  </span>
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6 py-8">
            <div className="text-6xl">{score === questions.length ? "🏆" : "🎉"}</div>
            <div>
              <p className="text-2xl font-bold mb-2">Game Complete!</p>
              <p className="text-lg text-muted-foreground">
                You scored {score} out of {questions.length}!
              </p>
            </div>
            <Button onClick={resetGame} size="lg">
              Play Again
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
