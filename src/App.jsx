import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import Message from './components/Message.jsx'

function App() {
  const [questions, setQuestions] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let ignore = false

    async function load() {
      try {
        const res = await fetch('/questions.json')
        if (!res.ok) throw new Error('HTTP ' + res.status)
        const data = await res.json()
        if (!ignore) {
          setQuestions(data)
          setStatus('ready')
        }
      } catch (err) {
        console.error(err)
        if (!ignore) setStatus('error')
      }s
    }

    load()
    return () => {
      ignore = true
    }
  }, [])

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <main className="mx-auto max-w-xl px-6 py-10">
        <Header />
        {status === 'loading' && <Message text="Loading questions..." />}
        {status === 'error' && <Message text="Could not load the questions." />}
        {status === 'ready' && (
          <Message text={questions.length + ' questions loaded.'} />
        )}
      </main>
    </div>
  )
}

export default App
