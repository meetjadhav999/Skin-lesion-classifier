export default function BookingCard({ image, imageAlt, pillClass, pillLabel, title, description, points, buttonLabel, onBook, delay = '' }) {
  return (
    <article className={`booking-card reveal ${delay}`.trim()}>
      <div className="booking-top">
        <img src={image} alt={imageAlt} />
        <div className={`pill ${pillClass}`}>{pillLabel}</div>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="booking-points">
        {points.map((point) => (
          <span key={point}>✓ {point}</span>
        ))}
      </div>
      <button className="btn btn-primary full" onClick={onBook}>{buttonLabel}</button>
    </article>
  )
}
