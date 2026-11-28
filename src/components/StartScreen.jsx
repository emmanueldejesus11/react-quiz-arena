import Leaderboard from './Leaderboard.jsx'

function StartScreen({ count, scores, dispatch }) {
  return (
    <>
      <div className="rounded-xl bg-white p-8 text-center shadow">
        <h2 className="text-2xl font-bold">Ready to play?</h2>
        <p className="mt-2 text-stone-500">
          {count} questions about React. Each correct answer is worth 10 points.
        </p>
        <button
          type="button"
          onClick={() => dispatch({ type: 'start' })}
          className="mt-6 cursor-pointer rounded-lg bg-[#8B1C2C] px-8 py-3 font-semibold text-white hover:bg-[#6E1522]"
        >
          Start
        </button>
      </div>
      <Leaderboard scores={scores} />
    </>
  )
}

export default StartScreen
