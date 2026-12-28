function Navbar() {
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
        <span>17:04:22</span>
        <button className="tm-btn-shift">Mode Garde de Nuit</button>
      </div>
    </header>
  )
}
export default Navbar