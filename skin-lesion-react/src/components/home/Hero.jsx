import { useApp } from '../../context/AppContext.jsx'
import skinScan from '../../assets/skin-scan.svg'

export default function Hero() {
  const { navigate } = useApp()

  return (
    <div className="hero">
      <div className="hero-glow hero-glow-a"></div>
      <div className="hero-glow hero-glow-b"></div>
      <div className="wrap hero-grid">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span className="dot"></span> AI-POWERED DERMATOLOGY ASSISTANT</div>
          <h1>Early skin detection, <em>clearly explained.</em></h1>
          <p className="lead">
            Upload a skin lesion photo and get an AI prediction, confidence score, explainable
            heatmap, plain-language guidance, and an easy path to a dermatologist.
          </p>
          <div className="btnrow">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('upload')}>
              Start analysis <span>→</span>
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => navigate('dashboard')}>
              View dashboard
            </button>
          </div>
          <div className="hero-trust">
            <div><span>✓</span> Secure demo</div>
            <div><span>✓</span> Explainable AI</div>
          </div>
        </div>

        <div className="hero-visual reveal delay-1">
          <div className="scan-shell">
            <div className="scan-topline">
              <span>Skin Lesion Vision</span>
              <span className="online"><i></i> Online</span>
            </div>
            <div className="scan-image-wrap">
              <img src={skinScan} alt="Stylized skin scan preview" className="scan-image" />
              <div className="scan-line"></div>
              <div className="focus-ring"></div>
              <div className="scan-label">Target region</div>
            </div>
            <div className="scan-info">
              <div><small>Model</small><strong>EfficientNet-B3</strong></div>
              <div><small>Result</small><strong>Benign nevus</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
