import { useState } from 'react'
import { Modal, Form, Button } from 'react-bootstrap'

const emptyForm = { title: '', description: '', price: '', rating: '', duration: '', category: 'Îles', image: '' }
const defaultImage = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80'

export default function AddDestinationModal({ show, onClose, onAdd }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const next = {}
    if (!form.title.trim()) next.title = 'Le titre est requis.'
    if (!form.price || Number(form.price) <= 0) next.price = 'Indiquez un prix valide.'
    if (!form.rating || Number(form.rating) < 0 || Number(form.rating) > 5) next.rating = 'La note doit être entre 0 et 5.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setTimeout(() => {
      onAdd({
        id: Date.now(),
        title: form.title,
        description: form.description || 'Une destination magnifique à explorer.',
        price: Number(form.price),
        rating: Number(form.rating),
        duration: form.duration || '5 jours',
        category: form.category,
        image: form.image || defaultImage,
        gallery: [form.image || defaultImage],
        highlights: ['Nouvelle destination ajoutée par vos soins'],
      })
      setForm(emptyForm)
      setSubmitting(false)
      onClose()
    }, 600)
  }

  const handleClose = () => {
    setForm(emptyForm)
    setErrors({})
    onClose()
  }

  return (
    <Modal show={show} onHide={handleClose} centered className="add-modal">
      <Modal.Header closeButton>
        <Modal.Title>Ajouter une nouvelle destination</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Titre</Form.Label>
            <Form.Control name="title" value={form.title} onChange={handleChange} isInvalid={!!errors.title} placeholder="ex: Kyoto, Japon" />
            <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={2} name="description" value={form.description} onChange={handleChange} placeholder="Décrivez brièvement la destination" />
          </Form.Group>

          <div className="d-flex gap-3">
            <Form.Group className="mb-3 flex-fill">
              <Form.Label>Catégorie</Form.Label>
              <Form.Select name="category" value={form.category} onChange={handleChange}>
                <option>Îles</option>
                <option>Montagne</option>
                <option>Ville</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3 flex-fill">
              <Form.Label>Durée</Form.Label>
              <Form.Control name="duration" value={form.duration} onChange={handleChange} placeholder="ex: 7 jours" />
            </Form.Group>
          </div>

          <Form.Group className="mb-3">
            <Form.Label>Image (URL)</Form.Label>
            <Form.Control name="image" value={form.image} onChange={handleChange} placeholder="https://..." />
            <div className="img-preview-box">
              {form.image ? <img src={form.image} alt="Aperçu" /> : 'Aperçu de l\'image'}
            </div>
          </Form.Group>

          <div className="d-flex gap-3">
            <Form.Group className="mb-3 flex-fill">
              <Form.Label>Prix ($)</Form.Label>
              <Form.Control type="number" name="price" value={form.price} onChange={handleChange} isInvalid={!!errors.price} />
              <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3 flex-fill">
              <Form.Label>Note (0-5)</Form.Label>
              <Form.Control type="number" step="0.1" min="0" max="5" name="rating" value={form.rating} onChange={handleChange} isInvalid={!!errors.rating} />
              <Form.Control.Feedback type="invalid">{errors.rating}</Form.Control.Feedback>
            </Form.Group>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={handleClose}>Annuler</Button>
          <Button className="btn-gold border-0" type="submit" disabled={submitting}>
            {submitting ? 'Ajout en cours...' : 'Ajouter la destination'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}
