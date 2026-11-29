import DestinationCard from './DestinationCard.jsx'

export default function DestinationsList({ destinations, view, favorites, onToggleFavorite, onOpenDetail, loading }) {
  if (loading) {
    return (
      <div className={view === 'grid' ? 'dest-grid' : 'dest-list'}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton-card"><div className="skeleton-shimmer" /></div>
        ))}
      </div>
    )
  }

  if (destinations.length === 0) {
    return (
      <div className="empty-state">
        <div className="icon">🧳</div>
        <h3>Aucune destination trouvée</h3>
        <p>Essayez d'élargir vos filtres ou votre recherche.</p>
      </div>
    )
  }

  return (
    <div className={view === 'grid' ? 'dest-grid' : 'dest-list'}>
      {destinations.map(dest => (
        <DestinationCard
          key={dest.id}
          destination={dest}
          isFavorite={favorites.has(dest.id)}
          onToggleFavorite={onToggleFavorite}
          onOpenDetail={onOpenDetail}
        />
      ))}
    </div>
  )
}
