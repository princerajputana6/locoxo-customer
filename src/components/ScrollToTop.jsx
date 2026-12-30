import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Resets the window scroll to the top on every route change. React Router keeps
// the previous page's scroll position by default, which made new pages open
// scrolled down (e.g. clicking a nav link landed partway/at the bottom). We use
// behavior:'instant' so it never animates even when CSS sets scroll-behavior:smooth.
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    } catch {
      window.scrollTo(0, 0) // older browsers that reject the options object
    }
  }, [pathname])

  return null
}

export default ScrollToTop
