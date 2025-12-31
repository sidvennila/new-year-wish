"use client"

export function FloatingElements() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {/* Cute Cat */}
      <div className="absolute top-[10%] left-[5%] animate-float">
        <div className="text-6xl">🐱</div>
      </div>

      {/* Monkey */}
      <div className="absolute top-[20%] right-[8%] animate-bounce-soft" style={{ animationDelay: "0.5s" }}>
        <div className="text-5xl">🐵</div>
      </div>

      {/* Teddy Bear */}
      <div className="absolute bottom-[15%] left-[10%] animate-wiggle">
        <div className="text-7xl">🧸</div>
      </div>

      {/* Stars */}
      <div className="absolute top-[30%] left-[15%] animate-pulse-glow">
        <div className="text-4xl">✨</div>
      </div>

      <div className="absolute top-[60%] right-[20%] animate-pulse-glow" style={{ animationDelay: "1s" }}>
        <div className="text-3xl">⭐</div>
      </div>

      {/* Hearts */}
      <div className="absolute top-[45%] left-[8%] animate-float" style={{ animationDelay: "0.8s" }}>
        <div className="text-4xl">💖</div>
      </div>

      <div className="absolute bottom-[25%] right-[12%] animate-float" style={{ animationDelay: "1.5s" }}>
        <div className="text-3xl">💝</div>
      </div>

      {/* Balloons */}
      <div className="absolute top-[70%] left-[25%] animate-bounce-soft" style={{ animationDelay: "0.3s" }}>
        <div className="text-4xl">🎈</div>
      </div>

      <div className="absolute top-[15%] right-[25%] animate-float" style={{ animationDelay: "1.2s" }}>
        <div className="text-4xl">🎉</div>
      </div>
    </div>
  )
}
