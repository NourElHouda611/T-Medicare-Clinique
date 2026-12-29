function DoctorCard({ doctor, onToggleAvailability }) {
  return (
    <article className="tm-doctor-card">
      <div className="tm-doctor-top">
        <div className="tm-avatar"></div>

        <div className="tm-doctor-info">
          <h3>{doctor.name}</h3>
          <p>{doctor.specialty} • {doctor.room || "Non assigné"}</p>
          <span className="tm-fee">{doctor.fee} DH</span>
        </div>
      </div>

            <button onClick={() => onToggleAvailability(doctor.id)}>
                  Basculer disponibilité
            </button>
    </article>
  );
}

export default DoctorCard;