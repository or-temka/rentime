import { useSyncExternalStore } from 'react'

const subscribe = (onStoreChange: () => void) => {
  window.addEventListener('resize', onStoreChange)
  return () => window.removeEventListener('resize', onStoreChange)
}

const getWindowWidth = () => window.innerWidth

// Identical on the server and during hydration. The real width is read
// after hydration, so the first render does not branch on `window`.
const getServerWindowWidth = () => 0

export const useWindowWidth = () =>
  useSyncExternalStore(subscribe, getWindowWidth, getServerWindowWidth)
