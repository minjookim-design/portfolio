/**
 * Archived Framer portfolio (2024/2025) mirrored at `/portfolio2024`.
 * Embeds the published Framer site full-bleed for a 1:1 recreation.
 */
import { useEffect } from 'react'
import { PORTFOLIO_2024_FRAMER_URL } from '../components/FooterEmail'
import './portfolio2024.css'

export function Portfolio2024Page() {
  useEffect(() => {
    const prev = document.title
    document.title = "Minjoo's Portfolio (2024)"
    document.documentElement.classList.add('portfolio-2024-active')
    return () => {
      document.title = prev
      document.documentElement.classList.remove('portfolio-2024-active')
    }
  }, [])

  return (
    <div className="portfolio-2024">
      <iframe
        className="portfolio-2024__frame"
        src={PORTFOLIO_2024_FRAMER_URL}
        title="Minjoo's Portfolio 2024"
        allow="autoplay; fullscreen; encrypted-media"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
