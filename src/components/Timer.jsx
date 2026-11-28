import { useEffect } from 'react'

function Timer({ secondsLeft, dispatch }) {
  useEffect(() => {
    const id = setInterval(() => {
      dispatch({ type: 'tick' })
    }, 1000)
    return () => clearInterval(id)
  }, [dispatch])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  let color = 'text-stone-600'
  if (secondsLeft <= 10) color = 'text-red-600'

  return (
    <p className={'mb-2 text-right font-mono text-lg font-semibold ' + color}>
      ⏱ {minutes}:{seconds}
    </p>
  )
}

export default Timer
