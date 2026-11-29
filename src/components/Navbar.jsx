import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'

const TABS = [
  { key: 'destinations', label: 'Destinations' },
  { key: 'tours', label: 'Tours' },
  { key: 'about', label: 'À propos' },
  { key: 'contact', label: 'Contact' },
]

export default function AppNavbar({ activeTab, onTabChange, onBookNow }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`site-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <Container>
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <button
            className="brand-mark border-0 bg-transparent p-0"
            onClick={() => onTabChange('destinations')}
            aria-label="Retour à l'accueil"
          >
            <span className="compass">🧭</span> DreamJourney
          </button>

          <div className="nav-pill-group">
            {TABS.map(tab => (
              <button
                key={tab.key}
                className={`nav-pill ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => onTabChange(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="d-flex align-items-center gap-3">
            <a className="call-link d-none d-md-flex" href="tel:+21671123456">
              📞 +216 71 123 456
            </a>
            <button className="btn-gold" onClick={onBookNow}>
              Réserver maintenant
            </button>
          </div>
        </div>
      </Container>
    </nav>
  )
}
