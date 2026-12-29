const FEATURES = [
  {
    icon: '⌕',
    title: 'AI disease detection',
    text: 'Simulated EfficientNet-style classification with confidence scoring for a realistic academic demo.',
    delay: '',
  },
  {
    icon: '◎',
    title: 'Grad-CAM explainability',
    text: 'Heatmap-style visual feedback highlights the region the AI is focusing on instead of hiding the reasoning.',
    delay: 'delay-1',
  },
  {
    icon: '▤',
    title: 'Report-ready results',
    text: 'Present predictions, notes, confidence, precautions, and next actions in a structured report experience.',
    delay: 'delay-2',
  },
]

export default function Capabilities() {
  return (
    <div className="wrap section-pad">
      <div className="section-head reveal">
        <div className="kicker">CAPABILITIES</div>
        <h2>Everything you need in one clean workflow</h2>
        <p>From image upload to prediction and explanation, each step is designed to feel simple and reassuring.</p>
      </div>
      <div className="grid3">
        {FEATURES.map((f) => (
          <article className={`feature-card reveal ${f.delay}`.trim()} key={f.title}>
            <div className="icon-box">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
