interface QuestionCardProps {
  targetNumber: number
}

export default function QuestionCard({ targetNumber }: QuestionCardProps) {
  return (
    <div className="mb-12 text-center">
      <div className="bg-gradient-to-b from-secondary to-yellow-300 rounded-3xl p-8 md:p-12 shadow-2xl inline-block">
        <p className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          Find number:
        </p>
        <p className="text-9xl md:text-10xl font-black text-primary drop-shadow-lg">
          {targetNumber}
        </p>
      </div>
    </div>
  )
}
