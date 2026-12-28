import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ClinicStatusBanner from './components/clinic/ClinicStatusBanner'

function App() {
  return (
    <div className="tm-app">
      <Navbar />

      <div className="tm-container">
        <ClinicStatusBanner />

        <section className="tm-kpi-grid">
          <article className="tm-kpi-card"><span>Médecins Actifs</span><strong>6</strong></article>
          <article className="tm-kpi-card"><span>Disponibles</span><strong>4</strong></article>
          <article className="tm-kpi-card"><span>Patients Orientés</span><strong>14</strong></article>
          <article className="tm-kpi-card"><span>RDV du Jour</span><strong>11</strong></article>
        </section>
      </div>

      <Footer />
    </div>
  )
}
export default App