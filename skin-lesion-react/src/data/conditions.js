export const conditions = [
  {
    name: 'Benign nevus',
    risk: 'Low',
    note: 'A common, non-cancerous mole. No urgent action is suggested by this demo result; continue monitoring for visible changes.',
  },
  {
    name: 'Seborrheic keratosis',
    risk: 'Low',
    note: 'A typically harmless, wart-like growth. This frontend demo only simulates a prediction and is not a medical diagnosis.',
  },
  {
    name: 'Actinic keratosis',
    risk: 'Monitor',
    note: 'A rough, sun-related patch that can require professional review. Consider discussing persistent changes with a dermatologist.',
  },
  {
    name: 'Melanoma (suspected)',
    risk: 'High',
    note: 'The simulation flagged irregular features. A real concerning lesion should be evaluated promptly by a qualified dermatologist.',
  },
]

export function pickRandomCondition() {
  return conditions[Math.floor(Math.random() * conditions.length)]
}

export function randomConfidence() {
  return (72 + Math.random() * 26).toFixed(1)
}
