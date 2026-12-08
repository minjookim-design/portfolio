/**
 * Grid / blueprint portfolio (Experimental Portfolio Design 2) at `/portfolio2025`.
 * Reuses the classic home shell previously published at `/test-home-classic`.
 */
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { HomePageView, HOME_PAGE_PRODUCTION_CONFIG } from './HomePageClassic'

export function Portfolio2025Page() {
  useEffect(() => {
    const prev = document.title
    document.title = "Minjoo's Portfolio (2025)"
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <>
      <HomePageView config={HOME_PAGE_PRODUCTION_CONFIG} />
      <Outlet />
    </>
  )
}
