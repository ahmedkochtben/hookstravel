import { useEffect, useMemo, useState } from 'react'
import './App.css'

import AppNavbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import FilterBar from './components/FilterBar.jsx'
import DestinationsList from './components/DestinationsList.jsx'
import DetailModal from './components/DetailModal.jsx'
import AddDestinationModal from './components/AddDestinationModal.jsx'
import ToursSection from './components/ToursSection.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ToastStack from './components/Toast.jsx'

import initialDestinations from './data/destinations.js'

let toastUid = 1

export default function App() {
  const [activeTab, setActiveTab] = useState('destinations')

  const [destinations, setDestinations] = useState(initialDestinations)
  const [favorites, setFavorites] = useState(() => new Set())
  const [search, setSearch] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [category, setCategory] = useState('')
  const [sortBy, setSortBy] = useState('popular')
  const [view, setView] = useState('grid')
  const [favOnly, setFavOnly] = useState(false)

  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedDestination, setSelectedDestination] = useState(null)

  const [loading, setLoading] = useState(false)
  const [toasts, setToasts] = useState([])

  const pushToast = message => {
    setToasts(prev => [...prev, { id: toastUid++, message }])
  }
  const dismissToast = id => setToasts(prev => prev.filter(t => t.id !== id))

  // Simulate a short loading state whenever the visible tab changes,
  // to give the "coming and going" feel between screens.
  useEffect(() => {
    if (activeTab !== 'destinations') return
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(timer)
  }, [activeTab])

  const filtered = useMemo(() => {
    let list = destinations.filter(d =>
      d.title.toLowerCase().includes(search.toLowerCase()) &&
      d.rating >= minRating &&
      (category ? d.category === category : true) &&
      (favOnly ? favorites.has(d.id) : true)
    )
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [destinations, search, minRating, category, favOnly, favorites, sortBy])

  const toggleFavorite = id => {
    setFavorites(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleAddDestination = newDest => {
    setDestinations(prev => [newDest, ...prev])
    pushToast(`"${newDest.title}" a été ajoutée aux destinations ✨`)
  }

  const handleBookDestination = dest => {
    setSelectedDestination(null)
    pushToast(`Demande de réservation envoyée pour ${dest.title} 🎉`)
  }

  const handleBookTour = tour => {
    pushToast(`Demande de réservation envoyée pour "${tour.title}" 🎉`)
  }

  const handleTabChange = tab => {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBookNow = () => {
    setActiveTab('destinations')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      <AppNavbar activeTab={activeTab} onTabChange={handleTabChange} onBookNow={handleBookNow} />

      {activeTab === 'destinations' && (
        <>
          <Hero
            search={search}
            onSearchChange={setSearch}
            onExploreClick={() => document.getElementById('destinations-grid')?.scrollIntoView({ behavior: 'smooth' })}
          />

          <div id="destinations-grid">
            <FilterBar
              resultsCount={filtered.length}
              minRating={minRating} onRatingChange={setMinRating}
              category={category} onCategoryChange={setCategory}
              sortBy={sortBy} onSortChange={setSortBy}
              view={view} onViewChange={setView}
              favOnly={favOnly} onFavOnlyChange={setFavOnly}
              onAddClick={() => setShowAddModal(true)}
            />

            <div className="content-wrap">
              <DestinationsList
                destinations={filtered}
                view={view}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onOpenDetail={setSelectedDestination}
                loading={loading}
              />
            </div>
          </div>
        </>
      )}

      {activeTab === 'tours' && (
        <div style={{ paddingTop: '2rem' }}>
          <ToursSection onBookTour={handleBookTour} />
        </div>
      )}

      {activeTab === 'about' && <About />}

      {activeTab === 'contact' && (
        <Contact onSend={() => pushToast('Votre message a bien été envoyé ✉️')} />
      )}

      <Footer
        onTabChange={handleTabChange}
        onNewsletterSubmit={email => pushToast(`Merci ! ${email} est inscrit à la newsletter 📬`)}
      />

      <DetailModal
        destination={selectedDestination}
        show={!!selectedDestination}
        onClose={() => setSelectedDestination(null)}
        isFavorite={selectedDestination ? favorites.has(selectedDestination.id) : false}
        onToggleFavorite={toggleFavorite}
        onBook={handleBookDestination}
      />

      <AddDestinationModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddDestination}
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
