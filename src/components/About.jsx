import { useEffect, useState } from 'react'

function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let start = null
    let frame
    const step = timestamp => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setValue(Math.floor(progress * target))
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])
  return value
}

export default function About() {
  const travelers = useCountUp(12400)
  const destinationsCount = useCountUp(54)
  const years = useCountUp(11)

  return (
    <section className="about-wrap">
      <div className="about-grid">
        <div className="about-text">
          <h2>Voyager, c'est notre façon de raconter le monde</h2>
          <p>
            Depuis plus de dix ans, DreamJourney conçoit des voyages qui sortent des sentiers battus.
            Nous croyons que chaque destination mérite d'être vécue avec des guides locaux, un rythme
            humain et une attention sincère aux détails.
          </p>
          <p>
            Notre équipe sélectionne personnellement chaque hébergement et chaque itinéraire, pour que
            vous n'ayez qu'une chose à faire : profiter du voyage.
          </p>
          <ul className="values-list">
            <li><span className="tick">✓</span> Guides locaux certifiés sur chaque circuit</li>
            <li><span className="tick">✓</span> Hébergements sélectionnés et vérifiés</li>
            <li><span className="tick">✓</span> Assistance 24h/24 pendant le voyage</li>
            <li><span className="tick">✓</span> Engagement pour un tourisme responsable</li>
          </ul>

          <div className="stats-row">
            <div className="stat-box">
              <div className="num">{travelers.toLocaleString('fr-FR')}+</div>
              <div className="label">Voyageurs conquis</div>
            </div>
            <div className="stat-box">
              <div className="num">{destinationsCount}</div>
              <div className="label">Destinations</div>
            </div>
            <div className="stat-box">
              <div className="num">{years}</div>
              <div className="label">Années d'expérience</div>
            </div>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80"
          alt="Équipe DreamJourney en préparation d'un voyage"
        />
      </div>
    </section>
  )
}
