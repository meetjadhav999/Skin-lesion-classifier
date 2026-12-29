import { useApp } from '../../context/AppContext.jsx'

export default function ConsultationHighlight() {
  const { navigate } = useApp()

  return (
    <div className="soft-section">
      <div className="wrap section-pad consultation-highlight">
        <div className="section-head reveal">
          <div className="kicker">CONSULTATIONS</div>
          <h2>AI first. Human expertise when it matters.</h2>
          <p>Move from a scan result to an online discussion or an in-person appointment without leaving the platform.</p>
        </div>
        <div className="grid2">
          <article className="consult-card reveal">
            <div className="consult-icon">💬</div>
            <div className="pill green">FREE</div>
            <h3>1:1 chat consultation</h3>
            <p>Discuss your scan and skin concerns with a dermatologist through a simple online chat flow.</p>
            <button className="btn btn-dark" onClick={() => navigate('consult')}>Book free chat</button>
          </article>
          <article className="consult-card reveal delay-1">
            <div className="consult-icon">🩺</div>
            <div className="pill blue">₹499 FIRST VISIT</div>
            <h3>Physical appointment</h3>
            <p>Choose an in-person consultation for a closer examination and professional treatment plan.</p>
            <button className="btn btn-dark" onClick={() => navigate('consult')}>Book appointment</button>
          </article>
        </div>
      </div>
    </div>
  )
}
