const TIPS = [
  { title: 'Good lighting', text: 'Avoid deep shadows and strong flash glare.' },
  { title: 'Keep it close', text: 'Make the skin area fill most of the frame.' },
  { title: 'Stay focused', text: 'Use a sharp photo without motion blur.' },
]

export default function PhotoTips() {
  return (
    <div className="tips-card reveal delay-1">
      <div className="tips-head">
        <span>Photo tips</span>
        <b>Better input → clearer demo</b>
      </div>
      {TIPS.map((tip, i) => (
        <div className="tip" key={tip.title}>
          <span>{i + 1}</span>
          <p><strong>{tip.title}</strong><br />{tip.text}</p>
        </div>
      ))}
    </div>
  )
}
