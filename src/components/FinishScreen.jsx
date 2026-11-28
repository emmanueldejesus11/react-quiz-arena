import { useState } from 'react'
import Leaderboard from './Leaderboard.jsx'

function FinishScreen({ points, maxPoints, timeUp, scores, onSave, dispatch }) {
  const [name, setName] = useState('')
  const [saved, setSaved] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (name.trim() === '') return
    onSave(name.trim(), points)
    setSaved(true)
  }

  const percent = Math.round((points / maxPoints) * 100)

  let message = 'Keep practicing. Review the lecture and try again.'
  if (percent >= 90) message = 'Outstanding! You really know React.'
  else if (percent >= 70) message = 'Great job! Just a few to review.'
  else if (percent >= 50) message = 'Not bad. You are getting there.'

  return (
    <>
      <div className="rounded-xl bg-white p-8 text-center shadow">
        {timeUp && (
          <p className="mb-3 font-semibold text-red-600">⏱ Time's up!</p>
        )}
        <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          Your score
        </p>
        <p className="my-2 text-5xl font-bold text-[#8B1C2C]">
          {points} / {maxPoints}
        </p>
        <p className="text-lg">
          {percent}% · {message}
        </p>
        {!saved && (
          <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="min-w-0 flex-1 rounded-lg border border-stone-300 px-3 py-2"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-lg border-2 border-[#8B1C2C] px-4 py-2 font-semibold text-[#8B1C2C] hover:bg-[#F8EDEF]"
            >
              Save score
            </button>
          </form>
        )}
        {saved && (
          <p className="mt-6 font-semibold text-teal-700">Score saved ✓</p>
        )}
        <button
          type="button"
          onClick={() => dispatch({ type: 'restart' })}
          className="mt-6 cursor-pointer rounded-lg bg-[#8B1C2C] px-8 py-3 font-semibold text-white hover:bg-[#6E1522]"
        >
          Play again
        </button>
      </div>
      <Leaderboard scores={scores} />
    </>
  )
}

export default FinishScreen
