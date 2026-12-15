/**
 * Projets du portfolio.
 *
 * Les liens « # » sont des placeholders à remplacer.
 * Les projets sans URL renseignée n'ont volontairement pas de lien
 * GitHub ou démo inventé : ils proposent un contact à la place.
 */

export const PROJECTS = [
  {
    id: 'scom',
    index: '01',
    title: 'SCOM',
    subtitle: 'Commercial Management System',
    category: 'Gestion commerciale',
    description:
      'Application de gestion commerciale permettant de gérer les vendeurs, rayons, commandes, commissions, paiements et indicateurs de performance.',
    tech: [
      'React',
      'Spring Boot',
      'Java',
      'Hibernate',
      'JPA',
      'MySQL',
      'REST API',
    ],
    architecture:
      'Frontend React + deux backends Java/Spring Boot selon les besoins du projet.',
    featured: true,
    links: {
      github: 'https://github.com/samimananaandrianarivo1-bo/',
      demo: '/demos/scom/index.html',
    },
    linksArePlaceholders: false,
  },
  {
    id: 'aemiss',
    index: '02',
    title: 'AEMISS Management System',
    subtitle: 'Plateforme de gestion',
    category: 'Gestion & API',
    description:
      "Plateforme de gestion développée pour répondre aux besoins de gestion d'un système académique/organisationnel.",
    tech: ['React', 'Spring Boot', 'MySQL', 'REST API', 'OpenAPI / Swagger'],
    architecture: '',
    featured: false,
    links: {
      github: null,
      demo: null,
    },
    linksArePlaceholders: false,
  },
  {
    id: 'data-ml',
    index: '03',
    title: 'Data Analysis & Machine Learning',
    subtitle: 'Projets Python',
    category: 'Data Science',
    description:
      "Ensemble de projets d'analyse de données et de Machine Learning réalisés avec Python.",
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
    architecture: '',
    featured: false,
    links: {
      github: null,
      demo: null,
    },
    linksArePlaceholders: false,
  },
  {
    id: 'graphs',
    index: '04',
    title: 'Graphes, algorithmes et systèmes intelligents',
    subtitle: 'Modélisation & stratégies',
    category: 'Algorithmique',
    description:
      'Travaux autour des graphes, des algorithmes, de la théorie des jeux et de la modélisation de stratégies dans des systèmes en interaction.',
    tech: ['Graphes', 'Algorithmes', 'Théorie des jeux', 'Modélisation'],
    architecture: '',
    featured: false,
    links: {
      github: null,
      demo: null,
    },
    linksArePlaceholders: false,
  },
]
