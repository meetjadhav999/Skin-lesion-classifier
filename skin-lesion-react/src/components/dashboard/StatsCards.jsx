const STATS = [
  { icon: '◫', value: '18', label: 'Total scans', note: '+4 this month', delay: '' },
  { icon: '!', value: '3', label: 'High-risk flagged', note: 'Needs review', delay: 'delay-1' },
  { icon: '%', value: '92%', label: 'Avg. confidence', note: 'Across all scans', delay: 'delay-2' },
]

export default function StatsCards() {
  return (
    <div className="grid3 stats-grid">
      {STATS.map((s) => (
        <article className={`stat-card reveal ${s.delay}`.trim()} key={s.label}>
          <div className="stat-icon">{s.icon}</div>
          <div>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
            <small>{s.note}</small>
          </div>
        </article>
      ))}
    </div>
  )
}
