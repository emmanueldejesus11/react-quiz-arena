import { useState } from 'react'

function NameField({ name, setName }) {
    return (
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your player name"
        className="w-full rounded-lg border border-stone-300 px-3 py-2"
      />
    )
  }
  
function PlayerCard() {
  const [name, setName] = useState('')
  const [xp, setXp] = useState(0)
  const [badges, setBadges] = useState([])

  function giveBonus() {
    for (let i = 0; i < 5; i++) {
      setXp(xp + 1)
    }
  }

  function addBadge() {
    badges.push('Badge ' + (badges.length + 1))
    setBadges(badges)
  }

  let shownName = name
  if (shownName === '') shownName = 'Player'

  return (
    <section className="mb-6 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 p-5">
      <p className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-800">
        Bug hunt · Player card
      </p>
      <NameField name={name} setName={setName} />
      <p className="mt-3 text-lg">
        <b>{shownName}</b> · {xp} XP
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={giveBonus}
          className="cursor-pointer rounded-lg bg-amber-500 px-3 py-1 font-semibold text-white"
        >
          Bonus +5 XP
        </button>
        <button
          type="button"
          onClick={addBadge}
          className="cursor-pointer rounded-lg bg-amber-500 px-3 py-1 font-semibold text-white"
        >
          Earn a badge
        </button>
      </div>
      {badges.length && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {badges.map((b) => (
            <li key={b} className="rounded-full bg-white px-3 py-1 text-sm">
              ⭐ {b}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default PlayerCard
