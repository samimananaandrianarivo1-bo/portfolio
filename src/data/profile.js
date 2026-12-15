/**
 * Données centrales du portfolio.
 *
 * Les coordonnées et liens sociaux sont renseignés.
 * Ne publiez jamais de données personnelles inventées.
 */

import profilePhoto from '../assets/photo-de-profil.jpg'

const email = {
  id: 'email',
  label: 'Email',
  icon: 'mail',
  value: 'samimananaandrianarivo1@gmail.com',
  href: 'mailto:samimananaandrianarivo1@gmail.com',
  placeholder: false,
}

const github = {
  id: 'github',
  label: 'GitHub',
  icon: 'github',
  value: 'github.com/samimananaandrianarivo1-bo',
  href: 'https://github.com/samimananaandrianarivo1-bo',
  placeholder: false,
}

const linkedin = {
  id: 'linkedin',
  label: 'LinkedIn',
  icon: 'linkedin',
  value: 'linkedin.com/in/samimanana-aimé-andrianarivo-7099a6420',
  href: 'https://www.linkedin.com/in/samimanana-aimé-andrianarivo-7099a6420',
  placeholder: false,
}

export const NAV_ITEMS = [
  { id: 'accueil', label: 'Accueil', href: '#accueil' },
  { id: 'apropos', label: 'À propos', href: '#apropos' },
  { id: 'competences', label: 'Compétences', href: '#competences' },
  { id: 'projets', label: 'Projets', href: '#projets' },
  { id: 'formation', label: 'Formation', href: '#formation' },
  { id: 'experiences', label: 'Expériences', href: '#experiences' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const PROFILE = {
  name: 'ANDRIANARIVO Samimanana Aimé',
  firstName: 'Aimé',
  logo: 'ANDRY.',
  initials: 'A.',
  role: 'Mathematics • Computer Science • Artificial Intelligence',
  degree:
    'M1 Mathématiques Informatique pour les Sciences Sociales (MISS)',
  faculty: 'Faculté des Sciences',
  university: 'Université de Fianarantsoa',
  location: 'Fianarantsoa, Madagascar',
  headline:
    'Je transforme des problèmes complexes en modèles mathématiques et solutions informatiques intelligentes.',
  intro:
    "M1 Mathématiques Informatique pour les Sciences Sociales (MISS) à la Faculté des Sciences de l'Université de Fianarantsoa.",
  photo: profilePhoto,
  email,
  socials: [github, linkedin, email],
  about: {
    paragraphs: [
      "Je suis étudiant en M1 Mathématiques Informatique pour les Sciences Sociales (MISS) à la Faculté des Sciences de l'Université de Fianarantsoa.",
      "Mon parcours se situe à l'intersection des mathématiques, de l'informatique et de l'Intelligence Artificielle.",
      "Je m'intéresse particulièrement à la modélisation, à l'optimisation, à la théorie des jeux, aux graphes, aux algorithmes et aux systèmes intelligents.",
    ],
    objective:
      "Mon objectif est de transformer des problèmes complexes en modèles et solutions informatiques utiles, en combinant raisonnement mathématique, analyse des données et développement logiciel.",
    pillars: [
      {
        id: 'degree',
        icon: 'graduation',
        label: 'Formation',
        title: 'M1 MISS',
        detail:
          "Mathématiques Informatique pour les Sciences Sociales — Faculté des Sciences, Université de Fianarantsoa.",
      },
      {
        id: 'foundations',
        icon: 'math',
        label: 'Fondations',
        title: 'Mathématiques + Informatique',
        detail:
          'Modélisation, optimisation, probabilités, graphes et algorithmes.',
      },
      {
        id: 'ai',
        icon: 'ai',
        label: 'Perspective',
        title: 'IA & Machine Learning',
        detail:
          'Analyse de données, apprentissage automatique et systèmes intelligents.',
      },
    ],
  },
}
