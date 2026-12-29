import logoMark from '../../assets/logo-mark.svg'

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <img src={logoMark} alt="" />
          <div>
            <strong>Skin Lesion</strong>
            <span>Educational frontend demo</span>
          </div>
        </div>
        <p>Not a medical device. Demo predictions are simulated and must not be used for diagnosis.</p>
        <div className="footer-links">
          <a href="#" onClick={(e) => e.preventDefault()}>GitHub</a>
          <a href="#" onClick={(e) => e.preventDefault()}>LinkedIn</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Email</a>
        </div>
      </div>
    </footer>
  )
}
