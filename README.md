# Portfolio — ANDRIANARIVO Samimanana Aimé

Portfolio personnel orienté **Mathématiques • Informatique • Data Science • Intelligence Artificielle**.

## Stack

- React 19 + Vite 8
- JavaScript / JSX
- Tailwind CSS 4 (`@tailwindcss/vite`)
- Framer Motion
- React Icons
- React Hook Form

Aucun backend n'est utilisé : le site est entièrement statique et le formulaire de contact ouvre le client mail du visiteur.

## Lancer le projet en local

```bash
npm install
npm run dev
```

Vite affiche ensuite l'URL locale (généralement `http://localhost:5173`).

## Vérifier la qualité

```bash
npm run lint
npm run build
npm run preview
```

## Structure

```text
src/
├── components/
│   ├── About.jsx
│   ├── Background.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Experience.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── Reveal.jsx
│   ├── SectionTitle.jsx
│   ├── Skills.jsx
│   └── SocialLinks.jsx
├── data/
│   ├── education.js
│   ├── experience.js
│   ├── profile.js
│   ├── projects.js
│   └── skills.js
├── hooks/
│   └── useActiveSection.js
├── App.jsx
├── index.css
└── main.jsx
```

## Informations à remplacer avant publication

Les champs restants sont centralisés dans `src/data/` :

1. `src/data/projects.js` :
   - URL de démo de SCOM (le GitHub de SCOM est renseigné) ;
   - tous les liens des autres projets lorsqu'ils seront disponibles.
2. `src/data/experience.js` :
   - période de la formation ODC Club Fianarantsoa.
3. Certifications officielles : elles sont volontairement absentes tant qu'aucun certificat n'est fourni.
4. `index.html` : image de prévisualisation (`og:image`) à ajouter si vous le souhaitez.

Déjà renseignés : nom, photo (`src/assets/photo-de-profil.jpg`), coordonnées (email, GitHub, LinkedIn) et années de formation (Licence 2025, M1 2025-2026).

Le formulaire de contact utilise `PROFILE.email.value` comme destination `mailto:`.
