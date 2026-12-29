<<<<<<< HEAD
import ClinicClock from '../clinic/ClinicClock';

function Navbar({ isNightShift, onToggleShift }) {
=======
function Navbar({ isNightShift, onToggleShift, showClock, onToggleClock }) {
>>>>>>> 0f9dae250d1b8a7707d175d069c90667eec8619c
  return (
    <header className="tm-navbar">
      <div className="tm-brand">
        <div className="tm-logo"></div>
        <div>
          <h1 className="tm-brand-title">Tanger Medicare</h1>
          <span className="tm-brand-sub">TMedicare • Gestion Clinique</span>
        </div>
      </div>
      <nav className="tm-nav-links">
        <a href="#doctors" className="active">Médecins</a>
        <a href="#waiting">Salle d'attente</a>
        <a href="#appointments">Rendez-vous</a>
      </nav>
      <div className="tm-clock-widget">
<<<<<<< HEAD
        <ClinicClock isNightShift={isNightShift} />
        <button className="tm-btn-shift" onClick={onToggleShift}>
          {isNightShift ? 'Mode Jour' : 'Mode Garde de Nuit'}
        </button>
=======
        {showClock && <span>17:04:22</span>}
        <button className="tm-btn-shift" onClick={onToggleShift}>
  {isNightShift ? '☀️ Jour' : '🌙 Nuit'}
</button>

<button className="tm-btn-shift" onClick={onToggleClock}>
  {showClock ? 'Masquer Horloge' : 'Afficher Horloge'}
</button>
>>>>>>> 0f9dae250d1b8a7707d175d069c90667eec8619c
      </div>
    </header>
  );
}

export default Navbar;