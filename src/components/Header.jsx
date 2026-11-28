import { useContext } from 'react'
import { SettingsContext } from '../SettingsContext.js'

function Header() {
  const { difficulty } = useContext(SettingsContext)

  return (
    <header className="mb-8 text-center">
      <h1 className="text-4xl font-bold text-[#8B1C2C]">React Quiz Arena</h1>
      <p className="mt-1 text-stone-500">How well do you know React?</p>
      <span className="mt-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold capitalize text-amber-800">
        {difficulty}
      </span>
    </header>
  )
}

export default Header
