import { useMemo } from 'react'

function Leaderboard({ scores }) {
  const top = useMemo(() => {
    return scores.toSorted((a, b) => b.points - a.points).slice(0, 5)
  }, [scores])
 
  if (top.length === 0) return null

  return (
    <div className="mt-6 rounded-xl bg-white p-6 text-left shadow">
      <h3 className="mb-3 text-lg font-bold">🏆 Top 5</h3>
      <ol className="divide-y divide-stone-200">
        {top.map((s, i) => (
          <li key={s.id} className="flex items-center gap-3 py-2">
            <span className="w-6 font-bold text-stone-400">{i + 1}</span>
            <span className="flex-1">{s.name}</span>
            <span className="text-xs capitalize text-stone-400">
              {s.difficulty}
            </span>
            <b>{s.points}</b>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Leaderboard
