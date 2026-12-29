const METRICS = [
  { value: '4-step', label: 'analysis workflow' },
  { value: '24/7', label: 'demo availability' },
  { value: '< 1 min', label: 'simulated scan result' },
  { value: '100%', label: 'browser-side demo' },
]

export default function MetricsStrip() {
  return (
    <div className="wrap metrics-strip reveal">
      {METRICS.map((m) => (
        <div key={m.label}>
          <strong>{m.value}</strong>
          <span>{m.label}</span>
        </div>
      ))}
    </div>
  )
}
