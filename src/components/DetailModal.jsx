import { useEffect, useState } from 'react'
import { Modal } from 'react-bootstrap'
import StarRating from './StarRating.jsx'

export default function DetailModal({ destination, show, onClose, isFavorite, onToggleFavorite, onBook }) {
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    setActiveImage(0)
  }, [destination])

  if (!destination) return null
  const gallery = destination.gallery && destination.gallery.length ? destination.gallery : [destination.image]

  return (
    <Modal show={show} onHide={onClose} centered size="lg" className="detail-modal">
      <div className="detail-gallery-main">
        <img src={gallery[activeImage]} alt={destination.title} />
      </div>
      <div className="detail-gallery-thumbs">
        {gallery.map((img, i) => (
          <img
            key={img}
            src={img}
            alt=""
            className={i === activeImage ? 'active' : ''}
            onClick={() => setActiveImage(i)}
          />
        ))}
      </div>
      <Modal.Body className="p-4">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <span className="dest-category-badge" style={{ position: 'static' }}>{destination.category}</span>
            <h2 className="display-font mt-2 mb-0" style={{ fontSize: '1.7rem' }}>{destination.title}</h2>
          </div>
          <button
            className={`btn-ghost-icon ${isFavorite ? 'is-active' : ''}`}
            onClick={() => onToggleFavorite(destination.id)}
            aria-label="Ajouter aux favoris"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <div className="d-flex align-items-center gap-3 mb-3">
          <StarRating rating={destination.rating} />
          <span className="text-muted">⏱ {destination.duration}</span>
        </div>

        <p className="text-muted" style={{ lineHeight: 1.7 }}>{destination.description}</p>

        <h6 className="fw-bold mt-3 mb-2">Points forts du voyage</h6>
        <ul className="detail-highlights">
          {destination.highlights?.map(h => <li key={h}>{h}</li>)}
        </ul>

        <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
          <span className="dest-price" style={{ fontSize: '1.3rem' }}>
            ${destination.price}<span> / personne</span>
          </span>
          <button className="btn-gold" onClick={() => onBook(destination)}>Réserver maintenant</button>
        </div>
      </Modal.Body>
    </Modal>
  )
}
