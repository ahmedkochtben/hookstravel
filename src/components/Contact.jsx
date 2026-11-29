import { useState } from 'react'

const emptyForm = { name: '', email: '', message: '' }

export default function Contact({ onSend }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Votre nom est requis.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Entrez un email valide.'
    if (!form.message.trim()) next.message = 'Un message est requis.'
    setErrors(next)
    if (Object.keys(next).length) return

    setSending(true)
    setTimeout(() => {
      setSending(false)
      setForm(emptyForm)
      onSend()
    }, 700)
  }

  return (
    <section className="contact-wrap">
      <div className="section-heading" style={{ padding: 0 }}>
        <h2>Une question ? Parlons voyage</h2>
        <p>Notre équipe vous répond sous 24h, pour affiner votre prochain itinéraire ensemble.</p>
      </div>

      <div className="contact-grid">
        <div className="info-card-list">
          <a className="info-card" href="tel:+21671123456">
            <span className="icon-circle">📞</span>
            <div><h4>Téléphone</h4><p>+216 71 123 456</p></div>
          </a>
          <a className="info-card" href="mailto:contact@dreamjourney.tn">
            <span className="icon-circle">✉️</span>
            <div><h4>Email</h4><p>contact@dreamjourney.tn</p></div>
          </a>
          <div className="info-card">
            <span className="icon-circle">📍</span>
            <div><h4>Adresse</h4><p>Avenue Habib Bourguiba, Gabès, Tunisie</p></div>
          </div>
          <div className="info-card">
            <span className="icon-circle">🕒</span>
            <div><h4>Horaires</h4><p>Lun - Sam, 9h00 - 18h00</p></div>
          </div>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="name">Nom complet</label>
            <input
              id="name" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              value={form.name} onChange={handleChange} placeholder="Votre nom"
            />
            {errors.name && <div className="invalid-feedback d-block">{errors.name}</div>}
          </div>
          <div className="mb-3">
            <label htmlFor="email">Email</label>
            <input
              id="email" name="email" type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              value={form.email} onChange={handleChange} placeholder="vous@exemple.com"
            />
            {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
          </div>
          <div className="mb-3">
            <label htmlFor="message">Message</label>
            <textarea
              id="message" name="message" rows={4} className={`form-control ${errors.message ? 'is-invalid' : ''}`}
              value={form.message} onChange={handleChange} placeholder="Parlez-nous de votre projet de voyage..."
            />
            {errors.message && <div className="invalid-feedback d-block">{errors.message}</div>}
          </div>
          <button type="submit" className="btn-gold w-100" disabled={sending}>
            {sending ? 'Envoi en cours...' : 'Envoyer le message'}
          </button>
        </form>
      </div>
    </section>
  )
}
