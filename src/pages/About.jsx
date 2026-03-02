import './About.css';

const team = [
  { name: 'Sophie Martin', role: 'Directrice Générale', emoji: '👩‍💼' },
  { name: 'Lucas Bernard', role: 'Responsable Commercial', emoji: '👨‍💼' },
  { name: 'Amina Dubois', role: 'Conseillère Senior', emoji: '👩‍💼' },
  { name: 'Pierre Lambert', role: 'Directeur Sinistres', emoji: '👨‍💼' },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="page-hero">
        <div className="section-container">
          <h1>À Propos d&apos;AssurancesPro</h1>
          <p>
            Depuis 1995, nous protégeons les particuliers et les entreprises avec
            des solutions d&apos;assurance sur mesure.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="section-container about-story__grid">
          <div className="about-story__text">
            <h2>Notre Histoire</h2>
            <p>
              Fondée en 1995 à Paris, AssurancesPro est née d&apos;une vision simple :
              rendre l&apos;assurance accessible, transparente et humaine. En trente ans,
              nous avons su construire une relation de confiance avec plus de 150 000
              clients à travers la France.
            </p>
            <p>
              Notre approche est centrée sur l&apos;écoute et la proximité. Chaque
              client bénéficie d&apos;un conseiller dédié qui connaît parfaitement sa
              situation et ses besoins.
            </p>
            <p>
              Aujourd&apos;hui, AssurancesPro continue d&apos;innover pour vous offrir des
              services digitaux modernes tout en conservant le contact humain qui
              fait notre réputation.
            </p>
          </div>
          <div className="about-story__values">
            <h2>Nos Valeurs</h2>
            {[
              { icon: '🤝', title: 'Confiance', text: 'Des engagements clairs et tenus.' },
              { icon: '💡', title: 'Transparence', text: 'Des contrats sans surprises.' },
              { icon: '❤️', title: 'Proximité', text: 'Un conseiller à votre écoute.' },
              { icon: '🌱', title: 'Responsabilité', text: 'Une entreprise engagée.' },
            ].map(({ icon, title, text }) => (
              <div key={title} className="value-item">
                <span>{icon}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team">
        <div className="section-container">
          <h2 className="section-title">Notre Équipe</h2>
          <div className="team-grid">
            {team.map(({ name, role, emoji }) => (
              <div key={name} className="team-card">
                <div className="team-card__avatar">{emoji}</div>
                <h3 className="team-card__name">{name}</h3>
                <p className="team-card__role">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
