/**
 * Catégories de compétences.
 *
 * Aucun pourcentage n'est affiché : les niveaux ne sont pas renseignés
 * et ne doivent pas être inventés.
 */

export const SKILL_CATEGORIES = [
  {
    id: 'mathematics',
    icon: 'math',
    title: 'Mathematics',
    subtitle: 'Modélisation & raisonnement',
    skills: [
      'Modélisation mathématique',
      'Optimisation',
      'Probabilités et statistiques',
      'Graphes et algorithmes',
    ],
  },
  {
    id: 'programming',
    icon: 'code',
    title: 'Programming',
    subtitle: 'Langages & logique',
    skills: ['Python', 'Java', 'JavaScript', 'HTML', 'CSS', 'R'],
  },
  {
    id: 'data-ai',
    icon: 'cpu',
    title: 'Data & AI',
    subtitle: 'Analyse & apprentissage',
    skills: [
      'Data Analysis',
      'Machine Learning',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'PySpark',
      'Intelligence Artificielle',
    ],
  },
  {
    id: 'web-software',
    icon: 'layers',
    title: 'Web & Software',
    subtitle: 'Applications & APIs',
    skills: [
      'React',
      'Spring Boot',
      'REST API',
      'MySQL',
      'Git',
      'GitHub',
    ],
  },
]
