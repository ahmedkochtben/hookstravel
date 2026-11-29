export default function TourCard({ tour, onBook }) {
  return (
    <article className="tour-card">
      <div className="tour-img"><img src={tour.image} alt={tour.title} loading="lazy" /></div>
      <div className="tour-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h3 style={{ fontSize: '1.05rem', margin: 0 }}>{tour.title}</h3>
          <span className={`diff-badge diff-${tour.difficulty}`}>{tour.difficulty}</span>
        </div>
        <p className="dest-desc">{tour.description}</p>
        <div className="tour-meta">
          <span>⏱ {tour.duration}</span>
          <span>👥 {tour.groupSize}</span>
        </div>
        <div className="dest-footer-row">
          <span className="dest-price">${tour.price}<span> / pers.</span></span>
          <button className="btn-explore" onClick={() => onBook(tour)}>Réserver</button>
        </div>
      </div>
    </article>
  )
}
