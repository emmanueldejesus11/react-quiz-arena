import { useReducer, useEffect } from 'react'
import { quizReducer, initialState } from './quizReducer.js'
import { useLocalStorage } from './useLocalStorage.js'
import { SettingsContext } from './SettingsContext.js'
import Header from './components/Header.jsx'
import Message from './components/Message.jsx'
import StartScreen from './components/StartScreen.jsx'
import Question from './components/Question.jsx'
import Progress from './components/Progress.jsx'
import FinishScreen from './components/FinishScreen.jsx'
import Timer from './components/Timer.jsx'
import PlayerCard from './bughunt/PlayerCard.jsx'
 
function App() {
  const [state, dispatch] = useReducer(quizReducer, initialState)
  const {
    questions,
    status,
    index,
    answer,
    points,
    secondsLeft,
    hidden,
    fiftyUsed,
  } = state
  const [scores, setScores] = useLocalStorage('leaderboard', [])
  const [difficulty, setDifficulty] = useLocalStorage('difficulty', 'normal')
 
  function handleSave(name, points) {
    setScores([...scores, { id: Date.now(), name, points, difficulty }])
  }
 
  useEffect(() => {
    let ignore = false
 
    async function load() {
      try {
        const res = await fetch('/questions.json')
        if (!res.ok) throw new Error('HTTP ' + res.status)
        const data = await res.json()
        if (!ignore) dispatch({ type: 'loaded', questions: data })
      } catch (err) {
        console.error(err)
        if (!ignore) dispatch({ type: 'failed' })
      }
    }
 
    load()
    return () => {
      ignore = true
    }
  }, [])
 
  return (
<SettingsContext value={{ difficulty, setDifficulty }}>
<div className="min-h-screen bg-stone-100 text-stone-800">
<main className="mx-auto max-w-xl px-6 py-10">
<Header />
<PlayerCard />
          {status === 'loading' && <Message text="Loading questions..." />}
          {status === 'error' && (
<Message text="Could not load the questions." />
          )}
          {status === 'ready' && (
<StartScreen
              count={questions.length}
              questions={questions}
              scores={scores}
              dispatch={dispatch}
            />
          )}
          {status === 'active' && (
<>
<Timer secondsLeft={secondsLeft} dispatch={dispatch} />
<Progress
                index={index}
                total={questions.length}
                points={points}
                answer={answer}
              />
<Question
                question={questions[index]}
                answer={answer}
                isLast={index === questions.length - 1}
                hidden={hidden}
                fiftyUsed={fiftyUsed}
                dispatch={dispatch}
              />
</>
          )}
          {status === 'finished' && (
<FinishScreen
              points={points}
              maxPoints={questions.length * 10}
              timeUp={secondsLeft === 0}
              scores={scores}
              onSave={handleSave}
              dispatch={dispatch}
            />
          )}
</main>
</div>
</SettingsContext>
  )
}
 
export default App