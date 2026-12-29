import StatsCards from '../components/dashboard/StatsCards.jsx'
import ScanActivityChart from '../components/dashboard/ScanActivityChart.jsx'
import RiskDonut from '../components/dashboard/RiskDonut.jsx'

export default function DashboardPage() {
  return (
    <section id="dashboard" className="page active">
      <div className="wrap section-pad page-inner">
        <div className="section-head reveal">
          <div className="kicker">OVERVIEW</div>
          <h2>Analytics dashboard</h2>
          <p>See scan volume, model confidence, risk distribution, and recent activity at a glance.</p>
        </div>

        <StatsCards />

        <div className="dashboard-grid">
          <ScanActivityChart />
          <RiskDonut />
        </div>
      </div>
    </section>
  )
}
