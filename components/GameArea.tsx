import { useState, useEffect } from 'react'
import QuestionCard from './QuestionCard'
import BalloonButton from './BalloonButton'
import Confetti from './Confetti'

interface GameAreaProps {
  targetNumber: number
  onCorrectAnswer: () => void
  onWrongAnswer: () => void
  feedbackMessage: string
  showFeedback: boolean
}

export default function GameArea({
  targetNumber,
  onCorrectAnswer,
  onWrongAnswer,
  feedbackMessage,
  showFeedback,
}: GameAreaProps) {
  const [numbers] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9])
  const [shakingNumber, setShakingNumber] = useState<number | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (feedbackMessage === '🎉 Correct!') {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 1500)
    }
  }, [feedbackMessage])

  const handleBalloonClick = (number: number) => {
    if (number === targetNumber) {
      onCorrectAnswer()
    } else {
      setShakingNumber(number)
      onWrongAnswer()
      setTimeout(() => setShakingNumber(null), 800)
    }
  }

  return (
    <div className="w-full">
      {showConfetti && <Confetti />}
      <QuestionCard targetNumber={targetNumber} />

      {/* Balloons Grid */}
      <div className="mb-8 flex justify-center">
        <div className="grid grid-cols-3 gap-4 md:gap-8 bg-white/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl">
          {numbers.map((number) => (
            <BalloonButton
              key={number}
              number={number}
              isCorrect={number === targetNumber}
              onClick={() => handleBalloonClick(number)}
              isShaking={shakingNumber === number}
            />
          ))}
        </div>
      </div>

      {/* Feedback Message */}
      {showFeedback && (
        <div
          className={`text-center text-3xl md:text-4xl font-black transition-all duration-300 ${
            feedbackMessage === '🎉 Correct!'
              ? 'text-accent animate-bounce'
              : 'text-primary'
          }`}
        >
          {feedbackMessage}
        </div>
      )}
    </div>
  )
}
