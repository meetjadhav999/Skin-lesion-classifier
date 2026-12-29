const RISK_CLASS = { Low: 'low', Monitor: 'mid', High: 'high' }

function formatDate(isoString) {
  const d = new Date(isoString)
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function HistoryTable({ scans }) {
  return (
    <table id="historyTable">
      <thead>
        <tr>
          <th>Date</th>
          <th>Image</th>
          <th>Prediction</th>
          <th>Confidence</th>
          <th>Risk</th>
        </tr>
      </thead>
      <tbody>
        {scans.map((scan) => (
          <tr key={scan.id}>
            <td>{formatDate(scan.created_at)}</td>
            <td>
              {scan.image_url && (
                <img src={scan.image_url} alt="" className="history-thumb" />
              )}
            </td>
            <td>{scan.prediction}</td>
            <td>{scan.confidence_pct}%</td>
            <td><span className={`status ${RISK_CLASS[scan.risk] || 'low'}`}>{scan.risk}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
