import { useEffect } from 'react'

/** Ajoute la classe de revelation aux elements .reveler entrant dans le viewport. */
export function useReveal() {
  useEffect(() => {
    const cibles = Array.from(document.querySelectorAll('.reveler'))
    if (!cibles.length) return

    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduit || !('IntersectionObserver' in window)) {
      cibles.forEach((el) => el.classList.add('reveler--visible'))
      return
    }

    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('reveler--visible')
            observateur.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    )

    cibles.forEach((el) => observateur.observe(el))
    return () => observateur.disconnect()
  }, [])
}
