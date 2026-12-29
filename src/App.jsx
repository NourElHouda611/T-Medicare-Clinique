import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ClinicStatusBanner from './components/clinic/ClinicStatusBanner'
import { useState } from 'react';
import WaitingRoomDice from './components/clinic/WaitingRoomDice';

function App() {
  const [patientsOriented, setPatientsOriented] = useState(0);

  const handlePatientOriented = () => {
    setPatientsOriented((prev) => prev + 1);
  };

  return (
    <div className="tm-app">
      <Navbar />

      <div className="tm-container">
        <ClinicStatusBanner />

        <section className="tm-kpi-grid">
          <article className="tm-kpi-card"><span>Médecins Actifs</span><strong>6</strong></article>
          <article className="tm-kpi-card"><span>Disponibles</span><strong>4</strong></article>
         <article className="tm-kpi-card"><span>Patients Orientés</span><strong>{patientsOriented}</strong></article>
          <article className="tm-kpi-card"><span>RDV du Jour</span><strong>11</strong></article>
        </section>
      <WaitingRoomDice onPatientOriented={handlePatientOriented} />
      </div>

      <Footer />
    </div>
  )
}
export default App