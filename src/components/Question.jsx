import { useEffect, useRef } from 'react'

function optionClass(i, answer, correct) {
  if (answer === null)
    return 'cursor-pointer border-stone-300 hover:border-[#8B1C2C]'
  if (i === correct) return 'border-teal-600 bg-teal-50'
  if (i === answer) return 'border-red-500 bg-red-50'
    return 'border-stone-200 opacity-50'
}
 
function Question({ question, answer, isLast, dispatch }) {
  const nextRef = useRef(null)
 
  useEffect(() => {
    if (answer !== null) nextRef.current.focus()
  }, [answer])
 
  let nextLabel = 'Next'
  if (isLast) nextLabel = 'Finish'
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-[#8B1C2C]">
        {question.topic}
      </p>
      <h2 className="mb-5 text-xl font-semibold">{question.question}</h2>
      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => (
          <button
            key={option}
            type="button"
            disabled={answer !== null}
            onClick={() => dispatch({ type: 'answer', option: i })}
            className={
              'rounded-lg border-2 px-4 py-3 text-left ' +
              optionClass(i, answer, question.answer)
           }
        >
            {option}
          </button>
        ))}
      </div>
      {answer !== null && (
        <button
          ref={nextRef}
          type="button"
         onClick={() => dispatch({ type: 'next' })}
          className="mt-5 w-full cursor-pointer rounded-lg bg-[#8B1C2C] py-3 font-semibold text-white hover:bg-[#6E1522]"
        >
         {nextLabel}
        </button>
      )}
    </div>
  )
}

export default Question
