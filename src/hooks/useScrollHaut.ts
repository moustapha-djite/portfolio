import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Remonte en haut a chaque changement de route, sauf ancre explicite. */
export function useScrollHaut() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])
}
