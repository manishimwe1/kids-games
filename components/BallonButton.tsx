import { useState } from 'react'

interface BalloonButtonProps {
  number: number
  isCorrect: boolean
  onClick: () => void
  isShaking?: boolean
}

export default function BalloonButton({
  number,
  isCorrect,
  onClick,
  isShaking,
}: BalloonButtonProps) {
  const [isPopped, setIsPopped] = useState(false)

  const handleClick = () => {
    if (!isPopped) {
      if (isCorrect) {
        setIsPopped(true)
        onClick()
      } else {
        onClick()
      }
    }
  }

  if (isPopped) {
    return (
      <div className="w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
        <div className="text-4xl md:text-5xl animate-bounce">💫</div>
      </div>
    )
  }

  return (
    <button
      onClick={handleClick}
      className={`w-24 h-24 md:w-32 md:h-32 rounded-full font-black text-3xl md:text-4xl transition-all duration-200 hover:scale-110 active:scale-95 shadow-xl relative overflow-hidden group ${
        isShaking ? 'animate-wiggle' : ''
      } bg-gradient-to-b from-accent to-orange-400 text-white hover:from-accent/90 hover:to-orange-500`}
      style={{
        animation: isShaking ? 'wiggle 0.5s ease-in-out' : 'float 3s ease-in-out infinite',
      }}
    >
      <div className="absolute inset-0 bg-white/20 rounded-full" />
      <span className="relative z-10">{number}</span>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes wiggle {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `}</style>
    </button>
  )
}
