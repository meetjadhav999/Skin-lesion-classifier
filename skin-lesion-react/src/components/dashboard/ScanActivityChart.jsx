import { weeklyScans } from '../../data/dashboardData.js'

export default function ScanActivityChart() {
  const max = Math.max(...weeklyScans.map((w) => w.value))

  return (
    <article className="chart-card reveal">
      <div className="card-title-row">
        <div>
          <h3>Scan activity</h3>
          <p>Last 6 weeks</p>
        </div>
        <div className="legend"><span></span> Scans</div>
      </div>
      <div className="chartwrap">
        {weeklyScans.map((w) => (
          <div className="bar-col" key={w.label}>
            <div
              className="bar"
              title={`${w.value} scans`}
              style={{ height: `${((w.value / max) * 100).toFixed(0)}%` }}
            ></div>
            <div className="bar-lbl">{w.label}</div>
          </div>
        ))}
      </div>
    </article>
  )
}
