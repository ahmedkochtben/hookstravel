import StarRating from './StarRating.jsx'

export default function DestinationCard({ destination, isFavorite, onToggleFavorite, onOpenDetail }) {
  return (
    <article className="dest-card" onClick={() => onOpenDetail(destination)}>
      <div className="dest-img-wrap">
        <img src={destination.image} alt={destination.title} loading="lazy" />
        <span className="dest-category-badge">{destination.category}</span>
        <button
          className={`btn-ghost-icon dest-fav-btn ${isFavorite ? 'is-active' : ''}`}
          onClick={e => { e.stopPropagation(); onToggleFavorite(destination.id) }}
          aria-label="Ajouter aux favoris"
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
        <span className="dest-rating-chip"><span className="star">★</span> {destination.rating.toFixed(1)}</span>
      </div>
      <div className="dest-body">
        <h3>{destination.title}</h3>
        <p className="dest-desc">{destination.description}</p>
        <div className="dest-meta-row">
          <span>⏱ {destination.duration}</span>
          <StarRating rating={destination.rating} />
        </div>
        <div className="dest-footer-row">
          <span className="dest-price">${destination.price}<span> / personne</span></span>
          <button className="btn-explore" onClick={e => { e.stopPropagation(); onOpenDetail(destination) }}>
            Découvrir
          </button>
        </div>
      </div>
    </article>
  )
}
