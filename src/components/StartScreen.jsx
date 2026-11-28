import { useContext } from 'react'
import { SettingsContext, SECONDS_PER_QUESTION } from '../SettingsContext.js'
import { shuffle } from '../shuffle.js'
import Leaderboard from './Leaderboard.jsx'
 
const LEVELS = ['easy', 'normal', 'hard']
 
function StartScreen({ count, questions, scores, dispatch }) {
  const { difficulty, setDifficulty } = useContext(SettingsContext)
  const seconds = SECONDS_PER_QUESTION[difficulty]
 
  function levelClass(level) {
    if (level === difficulty) return 'bg-[#8B1C2C] text-white'
    return 'bg-stone-100 text-stone-600 hover:bg-stone-200'
  }
 
  return (
    <>
      <div className="rounded-xl bg-white p-8 text-center shadow">
        <h2 className="text-2xl font-bold">Ready to play?</h2>
        <p className="mt-2 text-stone-500">
          {count} questions about React. Each correct answer is worth 10 points.
        </p>
        <div className="mt-5 flex justify-center gap-2">
          {LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setDifficulty(level)}
              className={
                'cursor-pointer rounded-full px-4 py-1 capitalize ' +
                levelClass(level)
              }
            >
              {level}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-stone-500">
          {seconds} seconds per question
        </p>
        <button
          type="button"
          onClick={() =>
            dispatch({
              type: 'start',
              secondsPerQuestion: seconds,
              questions: shuffle(questions),
            })
          }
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