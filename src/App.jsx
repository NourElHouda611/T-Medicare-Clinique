import { useState } from 'react';
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ClinicStatusBanner from './components/clinic/ClinicStatusBanner'
import DoctorCard from './components/doctors/DoctorCard';
import { doctors } from './data/mockData';
function App() {
    const [isNightShift, setIsNightShift] = useState(false);
    const [showClock, setShowClock] = useState(true);
    const toggleShift = () => {
        setIsNightShift((prev) => !prev);
          };
    const toggleClock = () => {
        setShowClock((prev) => !prev);
          };          
  return (
    <div className={`tm-app ${isNightShift ? "night-shift" : ""}`}>
      <Navbar isNightShift={isNightShift} onToggleShift={toggleShift}   showClock={showClock}
  onToggleClock={toggleClock}/>

      <div className="tm-container">
        <ClinicStatusBanner />

        <section className="tm-kpi-grid">
          <article className="tm-kpi-card"><span>Médecins Actifs</span><strong>6</strong></article>
          <article className="tm-kpi-card"><span>Disponibles</span><strong>4</strong></article>
          <article className="tm-kpi-card"><span>Patients Orientés</span><strong>14</strong></article>
          <article className="tm-kpi-card"><span>RDV du Jour</span><strong>11</strong></article>
        </section>
          <div className="tm-doctors-grid">
            <DoctorCard doctor={doctors[0]} />
           <DoctorCard doctor={doctors[1]} />
          </div>
      </div>

      <Footer />
    </div>
  )
}
export default App