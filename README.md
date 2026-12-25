# NAJM Landing

Landing page responsive de la formation NAJM / Sprint Hub (Sprint 02 — Task 01).
Construite avec **Vite**, **React (JSX)** et **Tailwind CSS** : sans état, sans événements React, sans API.

**Auteur :** _à compléter_
**Groupe :** _à compléter (G1 ou G2)_

## Captures

### Desktop (1440 px)
![Version desktop](docs/desktop.png)

### Mobile (390 px)
![Version mobile](docs/mobile.png)

## Commandes

Prérequis : Node.js 20.19+ ou 22.12+.

```bash
npm install      # installer les dépendances
npm run dev      # serveur local : http://localhost:5173
npm run build    # build de production dans dist/
npm run preview  # tester le build
```

## Structure

```
src/
  components/
    Header.jsx        Marque, navigation, bouton Rejoindre
    Hero.jsx          Titre principal et statistiques
    Program.jsx       Section #programme (3 cartes)
    SectionTitle.jsx  Titre réutilisable (kicker, title, text, theme)
    FeatureCard.jsx   Carte (number, title, description)
    Project.jsx       Section sombre #projet et aperçu de code
    CTA.jsx           Section #contact (title, text, email)
    Footer.jsx        Pied de page avec année automatique
  data/
    program.js        Données des 3 cartes
  App.jsx             Assemblage de la page
  main.jsx            Point d'entrée
  index.css           Import Tailwind, palette (@theme) et conteneur
public/
  favicon.svg
docs/
  desktop.png
  mobile.png
```
