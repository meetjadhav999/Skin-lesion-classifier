import Hero from '../components/home/Hero.jsx'
import MetricsStrip from '../components/home/MetricsStrip.jsx'
import Capabilities from '../components/home/Capabilities.jsx'

export default function HomePage() {
  return (
    <section id="home" className="page active">
      <Hero />
      {/* <MetricsStrip /> */}
      <Capabilities />
    </section>
  )
}
