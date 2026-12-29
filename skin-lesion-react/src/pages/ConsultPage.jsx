import BookingCard from '../components/consult/BookingCard.jsx'
import { useApp } from '../context/AppContext.jsx'
import doctorChat from '../assets/doctor-chat.svg'
import doctorClinic from '../assets/doctor-clinic.svg'

export default function ConsultPage() {
  const { showToast } = useApp()

  return (
    <section id="consult" className="page active">
      <div className="wrap section-pad page-inner">
        <div className="section-head reveal">
          <div className="kicker">CONSULTATIONS</div>
          <h2>Choose how you want to consult</h2>
          <p>This is a frontend booking demo. Buttons show the intended flow without processing real appointments or payments.</p>
        </div>

        <div className="grid2 consult-page-grid">
          <BookingCard
            image={doctorChat}
            imageAlt="Online dermatologist consultation illustration"
            pillClass="green"
            pillLabel="FREE"
            title="Free 1:1 chat consultation"
            description="Share your scan result and ask questions in a private online chat experience."
            points={['First session free', 'Simple chat workflow', 'Scan discussion']}
            buttonLabel="Book free chat"
            onBook={() => showToast('Free chat consultation booked (demo).')}
          />
          <BookingCard
            image={doctorClinic}
            imageAlt="Clinic appointment illustration"
            pillClass="blue"
            pillLabel="₹499"
            title="Physical appointment"
            description="Visit a partner clinic for an in-person examination and treatment discussion."
            points={['In-person evaluation', 'Treatment guidance', 'Clinic experience']}
            buttonLabel="Book appointment"
            onBook={() => showToast('Appointment booking started (demo).')}
            delay="delay-1"
          />
        </div>
      </div>
    </section>
  )
}
