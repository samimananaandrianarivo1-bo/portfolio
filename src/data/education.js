/**
 * Parcours académique.
 *
 * Les libellés « Formation actuelle » et « Formation précédente »
 * servent de repères dans la timeline.
 */

export const EDUCATION = [
  {
    id: 'm1-miss',
    level: 'M1',
    period: '2025-2026',
    status: 'Formation actuelle',
    degree:
      'Mathématiques Informatique pour les Sciences Sociales (MISS)',
    institution: 'Université de Fianarantsoa',
    faculty: 'Faculté des Sciences',
    current: true,
    focus: [
      'Modélisation mathématique',
      'Informatique',
      'Analyse de données',
      'Intelligence artificielle',
    ],
  },
  {
    id: 'licence-miss',
    level: 'Licence',
    period: '2025',
    status: 'Formation précédente',
    degree:
      'Mathématiques Informatique pour les Sciences Sociales (MISS)',
    institution: 'Université de Fianarantsoa',
    faculty: 'Faculté des Sciences',
    current: false,
    focus: [
      'Mathématiques',
      'Informatique',
      'Probabilités & statistiques',
      'Algorithmique',
    ],
  },
]
