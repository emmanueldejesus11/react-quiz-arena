import { createContext } from 'react'

export const SettingsContext = createContext(null)

export const SECONDS_PER_QUESTION = {
  easy: 25,
  normal: 15,
  hard: 8,
}
