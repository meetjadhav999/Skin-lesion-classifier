import { riskDistribution } from '../../data/dashboardData.js'

export default function RiskDonut() {
  const { total, low, mid, high } = riskDistribution

  return (
    <article className="chart-card risk-card reveal delay-1">
      <div className="card-title-row">
        <div>
          <h3>Risk distribution</h3>
          <p>Current records</p>
        </div>
      </div>
      <div className="donut-wrap">
        <div className="donut">
          <div>
            <strong>{total}</strong>
            <span>scans</span>
          </div>
        </div>
        <div className="risk-legend">
          <div><i className="low-dot"></i><span>Low</span><b>{low}</b></div>
          <div><i className="mid-dot"></i><span>Monitor</span><b>{mid}</b></div>
          <div><i className="high-dot"></i><span>High</span><b>{high}</b></div>
        </div>
      </div>
    </article>
  )
}
