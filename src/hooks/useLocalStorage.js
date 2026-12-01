import { useState, useEffect } from 'react'

export function useLocalStorage(key, initialValue) {
  // Passing a function to useState means it runs only on the first render,
  // so we don't read localStorage on every re-render.
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue // corrupted data or storage blocked: fall back
    }
  })

  // Whenever the value changes, save it.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full or unavailable: the app still works, it just won't persist
    }
  }, [key, value])

  return [value, setValue]
}
