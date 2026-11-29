export default function FilterBar({
  resultsCount,
  minRating, onRatingChange,
  category, onCategoryChange,
  sortBy, onSortChange,
  view, onViewChange,
  favOnly, onFavOnlyChange,
  onAddClick,
}) {
  return (
    <div className="filter-bar">
      <div>
        <span className="results-count">{resultsCount} destination{resultsCount !== 1 ? 's' : ''} trouvée{resultsCount !== 1 ? 's' : ''}</span>
      </div>

      <div className="filter-controls">
        <select className="pill-select" value={category} onChange={e => onCategoryChange(e.target.value)}>
          <option value="">Toutes les catégories</option>
          <option value="Îles">Îles</option>
          <option value="Montagne">Montagne</option>
          <option value="Ville">Ville</option>
        </select>

        <select className="pill-select" value={minRating} onChange={e => onRatingChange(Number(e.target.value))}>
          <option value={0}>Toutes les notes</option>
          <option value={4.5}>4.5 ★ et plus</option>
          <option value={4.8}>4.8 ★ et plus</option>
        </select>

        <select className="pill-select" value={sortBy} onChange={e => onSortChange(e.target.value)}>
          <option value="popular">Trier : Popularité</option>
          <option value="price-asc">Trier : Prix croissant</option>
          <option value="price-desc">Trier : Prix décroissant</option>
          <option value="rating">Trier : Mieux notées</option>
        </select>

        <button
          className={`fav-toggle-chip ${favOnly ? 'active' : ''}`}
          onClick={() => onFavOnlyChange(!favOnly)}
        >
          {favOnly ? '❤️' : '🤍'} Favoris
        </button>

        <div className="view-toggle">
          <button className={view === 'grid' ? 'active' : ''} onClick={() => onViewChange('grid')} aria-label="Vue grille">▦</button>
          <button className={view === 'list' ? 'active' : ''} onClick={() => onViewChange('list')} aria-label="Vue liste">☰</button>
        </div>

        <button className="btn-teal" onClick={onAddClick}>+ Ajouter une destination</button>
      </div>
    </div>
  )
}
