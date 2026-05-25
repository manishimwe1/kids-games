interface GameControlsProps {
  onRestart: () => void
}

export default function GameControls({ onRestart }: GameControlsProps) {
  return (
    <div className="flex justify-center gap-4 md:gap-8 mt-12">
      <button
        onClick={onRestart}
        className="px-8 md:px-12 py-4 md:py-6 bg-primary hover:bg-primary/90 text-white font-black text-2xl md:text-3xl rounded-full shadow-xl transition-all hover:scale-105 active:scale-95"
      >
        🔄 Restart Game
      </button>
      <button
        onClick={() => window.location.reload()}
        className="px-8 md:px-12 py-4 md:py-6 bg-secondary hover:bg-yellow-400 text-foreground font-black text-2xl md:text-3xl rounded-full shadow-xl transition-all hover:scale-105 active:scale-95"
      >
        🏠 Home
      </button>
    </div>
  )
}
