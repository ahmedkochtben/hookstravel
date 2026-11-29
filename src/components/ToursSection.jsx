import tours from '../data/tours.js'
import TourCard from './TourCard.jsx'

export default function ToursSection({ onBookTour }) {
  return (
    <section id="tours-section">
      <div className="section-heading">
        <h2>Tours organisés par nos experts</h2>
        <p>Des circuits clé en main, encadrés par des guides locaux passionnés, pour vivre l'aventure sans rien organiser.</p>
      </div>
      <div className="tour-grid">
        {tours.map(tour => (
          <TourCard key={tour.id} tour={tour} onBook={onBookTour} />
        ))}
      </div>
    </section>
  )
}
