# 🧭 DreamJourney — Travel Destinations App (version Pro)

Projet réalisé dans le cadre du module **Projet d'Application de Nouvelles Technologies**
(ISIMG Gabès, FIGL3 — TP n°4 : React Hooks), enrichi avec un design professionnel et des
fonctionnalités avancées au-delà de l'énoncé initial.

## 🚀 Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'URL affichée dans le terminal (par défaut http://localhost:5173).

## ✨ Fonctionnalités

### Destinations
- Hero avec carrousel d'images en fondu enchaîné (photos libres de droits, Unsplash)
- Recherche par titre, filtre par catégorie et par note
- Tri (prix croissant/décroissant, meilleures notes)
- Vue grille / vue liste
- Système de favoris (cœur cliquable, filtre "Favoris uniquement")
- Fiche détail en modal avec galerie d'images cliquable, points forts et réservation
- Ajout d'une nouvelle destination via une modal (formulaire validé, aperçu image, catégorie, durée)
- État de chargement (skeleton) et état vide gérés

### Tours organisés
- Catalogue de circuits avec badge de difficulté, durée, taille de groupe, prix
- Bouton de réservation fonctionnel (notification de confirmation)

### À propos
- Compteurs animés (voyageurs, destinations, années d'expérience)
- Présentation de la mission et des valeurs

### Contact
- Formulaire avec validation (nom, email, message)
- Cartes d'information cliquables (téléphone, email)

### Transverse
- Navigation par onglets (Destinations / Tours / À propos / Contact) sans rechargement
- Navbar fixe avec ombre au scroll
- Système de notifications (toasts) pour chaque action (ajout, réservation, message, newsletter)
- Design responsive (mobile, tablette, desktop)
- Tous les boutons sont fonctionnels (aucun bouton décoratif)

## 🛠️ Stack technique
- React 18 + Vite
- React-Bootstrap (composants Modal/Form) + CSS personnalisé (design system propre, hors Bootstrap par défaut)
- 100% Hooks : `useState`, `useEffect`, `useMemo`

## 📁 Structure
```
src/
├── components/   → Navbar, Hero, FilterBar, DestinationCard(s), DetailModal,
│                   AddDestinationModal, ToursSection, TourCard, About, Contact,
│                   Footer, Toast, StarRating
├── data/         → destinations.js, tours.js
├── App.jsx       → état global et composition des écrans
└── App.css       → design system (couleurs, typographies, composants)
```
