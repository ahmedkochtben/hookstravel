import { useState } from 'react'

export default function Footer({ onTabChange, onNewsletterSubmit }) {
  const [email, setEmail] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    if (!email.trim()) return
    onNewsletterSubmit(email)
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="brand-mark" style={{ color: '#fff' }}><span className="compass">🧭</span> DreamJourney</div>
          <p>Des voyages pensés comme des souvenirs : sur mesure, authentiques et sans mauvaise surprise.</p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
          </div>
        </div>

        <div>
          <h5>Explorer</h5>
          <ul>
            <li><button className="btn btn-link p-0 text-start" style={{ color: 'inherit' }} onClick={() => onTabChange('destinations')}>Destinations</button></li>
            <li><button className="btn btn-link p-0 text-start" style={{ color: 'inherit' }} onClick={() => onTabChange('tours')}>Tours</button></li>
            <li><button className="btn btn-link p-0 text-start" style={{ color: 'inherit' }} onClick={() => onTabChange('about')}>À propos</button></li>
          </ul>
        </div>

        <div>
          <h5>Support</h5>
          <ul>
            <li><button className="btn btn-link p-0 text-start" style={{ color: 'inherit' }} onClick={() => onTabChange('contact')}>Contact</button></li>
            <li><a href="tel:+21671123456">+216 71 123 456</a></li>
            <li><a href="mailto:contact@dreamjourney.tn">contact@dreamjourney.tn</a></li>
          </ul>
        </div>

        <div>
          <h5>Newsletter</h5>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.85rem' }}>Recevez nos meilleures offres chaque mois.</p>
          <form className="newsletter-row" onSubmit={handleSubmit}>
            <input
              type="email" placeholder="Votre email" value={email}
              onChange={e => setEmail(e.target.value)} required
            />
            <button type="submit" className="btn-gold">OK</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 DreamJourney. Tous droits réservés.</span>
        <span>Projet pédagogique — ISIMG Gabès, module Projet d'Application de Nouvelles Technologies</span>
      </div>
    </footer>
  )
}
