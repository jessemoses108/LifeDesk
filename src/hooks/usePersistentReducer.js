import { useLocalStorage } from './useLocalStorage'

// The reducer pattern (pure reducer + dispatch) on top of useLocalStorage.
export function usePersistentReducer(reducer, key, initialValue) {
  const [state, setState] = useLocalStorage(key, initialValue)

  // dispatch(action) runs the reducer on the current state and saves the result.
  const dispatch = (action) => setState((current) => reducer(current, action))

  return [state, dispatch]
}
