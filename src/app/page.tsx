'use client'

import { useState, useEffect } from 'react'
import GameHeader from '@/components/GameHeader'
import GameArea from '@/components/GameArea'
import ScoreBoard from '@/components/ScoreBoard'
import GameControls from '@/components/GameControls'
import StartScreen from '@/components/StartScreen'

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false)
  const [score, setScore] = useState(0)
  const [targetNumber, setTargetNumber] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState('')

  useEffect(() => {
    if (gameStarted) {
      generateNewQuestion()
    }
  }, [gameStarted])

  const generateNewQuestion = () => {
    const newNumber = Math.floor(Math.random() * 9) + 1
    setTargetNumber(newNumber)
    setShowFeedback(false)
  }

  const handleCorrectAnswer = () => {
    setScore(score + 1)
    setFeedbackMessage('🎉 Correct!')
    setShowFeedback(true)
    setTimeout(() => {
      generateNewQuestion()
    }, 1000)
  }

  const handleWrongAnswer = () => {
    setFeedbackMessage('Try again!')
    setShowFeedback(true)
    setTimeout(() => {
      setShowFeedback(false)
    }, 800)
  }

  const handleRestart = () => {
    setScore(0)
    setGameStarted(false)
    generateNewQuestion()
  }

  const handleStartGame = () => {
    setGameStarted(true)
  }

  if (!gameStarted) {
    return <StartScreen onStartGame={handleStartGame} />
  }

  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-blue-100 via-purple-50 to-pink-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <GameHeader />
        <ScoreBoard score={score} />
        <GameArea
          targetNumber={targetNumber}
          onCorrectAnswer={handleCorrectAnswer}
          onWrongAnswer={handleWrongAnswer}
          feedbackMessage={feedbackMessage}
          showFeedback={showFeedback}
        />
        <GameControls onRestart={handleRestart} />
      </div>
    </main>
  )
}
