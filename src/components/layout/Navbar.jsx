import ClinicClock from '../clinic/ClinicClock';

function Navbar({ isNightShift, onToggleShift }) {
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
        <ClinicClock isNightShift={isNightShift} />
        <button className="tm-btn-shift" onClick={onToggleShift}>
          {isNightShift ? 'Mode Jour' : 'Mode Garde de Nuit'}
        </button>
      </div>
    </header>
  );
}

export default Navbar;