import { useEffect, useState } from 'react'

const SLIDES = [
  'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1600&q=80',
  'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1600&q=80',
  'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1600&q=80',
  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&q=80',
]

export default function Hero({ search, onSearchChange, onExploreClick }) {
  const [slideIndex, setSlideIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex(prev => (prev + 1) % SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="hero">
      {SLIDES.map((src, i) => (
        <div
          key={src}
          className={`hero-slide ${i === slideIndex ? 'is-active' : ''}`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}

      <p className="hero-eyebrow">Plus de 50 destinations à travers le monde</p>
      <h1 className="hero-title">Votre prochaine aventure commence ici</h1>
      <p className="hero-subtitle">
        Des voyages sur mesure, des guides passionnés et des expériences authentiques,
        pensés pour celles et ceux qui veulent voir le monde autrement.
      </p>
      <div className="hero-cta-row">
        <button className="btn-gold" onClick={onExploreClick}>Explorer les destinations</button>
        <a className="btn-outline-light-pill" href="#tours-section">Voir les tours organisés</a>
      </div>

      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === slideIndex ? 'active' : ''}`}
            onClick={() => setSlideIndex(i)}
            aria-label={`Image ${i + 1}`}
          />
        ))}
      </div>

      <div className="search-card">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            placeholder="Rechercher une destination (ex: Bali, Paris...)"
            value={search}
            onChange={e => onSearchChange(e.target.value)}
          />
        </div>
        <button className="btn-teal" onClick={onExploreClick}>Rechercher</button>
      </div>
    </section>
  )
}
