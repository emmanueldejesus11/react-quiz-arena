function FinishScreen({ points, maxPoints, timeUp, dispatch }) {
  const percent = Math.round((points / maxPoints) * 100)

  let message = 'Keep practicing. Review the lecture and try again.'
  if (percent >= 90) message = 'Outstanding! You really know React.'
  else if (percent >= 70) message = 'Great job! Just a few to review.'
  else if (percent >= 50) message = 'Not bad. You are getting there.'

  return (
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
      <button
        type="button"
        onClick={() => dispatch({ type: 'restart' })}
        className="mt-6 cursor-pointer rounded-lg bg-[#8B1C2C] px-8 py-3 font-semibold text-white hover:bg-[#6E1522]"
      >
        Play again
      </button>
    </div>
  )
}

export default FinishScreen
