interface StartScreenProps {
  onStartGame: () => void
}

export default function StartScreen({ onStartGame }: StartScreenProps) {
  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-blue-100 via-purple-50 to-pink-100 flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <div className="mb-8 animate-bounce">
          <div className="text-9xl md:text-10xl">🎈</div>
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-primary mb-4 text-balance">
          Pop the Correct Number!
        </h1>

        <p className="text-3xl md:text-4xl font-bold text-primary/80 mb-8">
          Help kids learn numbers by popping balloons! 🎉
        </p>

        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl mb-12 max-w-2xl mx-auto">
          <div className="text-2xl md:text-3xl font-bold text-foreground space-y-4 text-left">
            <p>✨ <span className="text-accent">Tap the right number</span></p>
            <p>🎊 <span className="text-primary">Hear sounds and see confetti</span></p>
            <p>⭐ <span className="text-accent">Build your score</span></p>
            <p>🎮 <span className="text-primary">Perfect for ages 3-6</span></p>
          </div>
        </div>

        <button
          onClick={onStartGame}
          className="px-12 md:px-16 py-6 md:py-8 bg-accent hover:bg-orange-500 text-white font-black text-4xl md:text-5xl rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 mb-8"
        >
          🚀 Start Game
        </button>

        <div className="flex justify-center gap-4 md:gap-8 text-5xl md:text-6xl">
          <span className="animate-bounce" style={{ animationDelay: '0s' }}>
            🎈
          </span>
          <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>
            ⭐
          </span>
          <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>
            🎉
          </span>
          <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>
            🌟
          </span>
          <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>
            🎊
          </span>
        </div>
      </div>
    </main>
  )
}
