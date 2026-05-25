interface ScoreBoardProps {
  score: number
}

export default function ScoreBoard({ score }: ScoreBoardProps) {
  return (
    <div className="flex justify-between items-center mb-12">
      <div className="text-2xl md:text-3xl font-bold text-primary">
        ⭐ Score: <span className="text-accent">{score}</span>
      </div>
      <div className="text-xl md:text-2xl font-bold text-primary">
        🎈 Balloons Popped: <span className="text-accent">{score}</span>
      </div>
    </div>
  )
}
