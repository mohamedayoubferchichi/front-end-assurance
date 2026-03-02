import { Link } from 'react-router-dom';
import './Home.css';

const services = [
  {
    icon: '🚗',
    title: 'Assurance Auto',
    description:
      'Protégez votre véhicule avec nos formules sur mesure : responsabilité civile, tous risques ou intermédiaire.',
  },
  {
    icon: '🏠',
    title: 'Assurance Habitation',
    description:
      'Couvrez votre logement contre les sinistres, dégâts des eaux, incendie et responsabilité civile.',
  },
  {
    icon: '💊',
    title: 'Assurance Santé',
    description:
      'Bénéficiez d\'un remboursement optimal de vos frais médicaux, dentaires et optiques.',
  },
  {
    icon: '❤️',
    title: 'Assurance Vie',
    description:
      'Préparez l\'avenir de vos proches avec nos solutions d\'épargne et de prévoyance.',
  },
];

const stats = [
  { value: '30 ans', label: "d'expérience" },
  { value: '150 000', label: 'clients assurés' },
  { value: '98%', label: 'de satisfaction' },
  { value: '24/7', label: 'assistance disponible' },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero__content">
          <h1 className="hero__title">
            Votre assurance,<br />
            <span className="hero__title--accent">simple et efficace</span>
          </h1>
          <p className="hero__subtitle">
            AssurancesPro vous accompagne à chaque étape de votre vie avec des
            couvertures adaptées à vos besoins et à votre budget.
          </p>
          <div className="hero__actions">
            <Link to="/contact" className="btn btn--primary">
              Obtenir un devis gratuit
            </Link>
            <Link to="/services" className="btn btn--outline">
              Découvrir nos services
            </Link>
          </div>
        </div>
        <div className="hero__image">
          <div className="hero__badge">
            <span>🛡️</span>
            <div>
              <strong>Confiance &amp; Sécurité</strong>
              <small>Depuis 1995</small>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="stats__container">
          {stats.map(({ value, label }) => (
            <div key={label} className="stats__item">
              <span className="stats__value">{value}</span>
              <span className="stats__label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="services-preview">
        <div className="section-container">
          <h2 className="section-title">Nos Solutions d&apos;Assurance</h2>
          <p className="section-subtitle">
            Choisissez la protection qui vous convient parmi nos offres.
          </p>
          <div className="cards-grid">
            {services.map(({ icon, title, description }) => (
              <div key={title} className="card">
                <div className="card__icon">{icon}</div>
                <h3 className="card__title">{title}</h3>
                <p className="card__description">{description}</p>
                <Link to="/contact" className="card__link">
                  Demander un devis →
                </Link>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/services" className="btn btn--primary">
              Voir tous nos services
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="why-us">
        <div className="section-container">
          <h2 className="section-title">Pourquoi Nous Choisir ?</h2>
          <div className="why-grid">
            {[
              { icon: '⚡', title: 'Réponse rapide', text: 'Devis en moins de 24h et prise en charge immédiate de vos sinistres.' },
              { icon: '💶', title: 'Tarifs compétitifs', text: 'Des offres transparentes sans frais cachés, adaptées à votre budget.' },
              { icon: '🤝', title: 'Conseillers dédiés', text: 'Un conseiller personnel vous accompagne tout au long de votre contrat.' },
              { icon: '📱', title: 'Espace en ligne', text: 'Gérez vos contrats, déclarez vos sinistres depuis votre espace client.' },
            ].map(({ icon, title, text }) => (
              <div key={title} className="why-item">
                <span className="why-item__icon">{icon}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="cta-banner">
        <div className="section-container cta-banner__inner">
          <div>
            <h2>Prêt à vous protéger ?</h2>
            <p>Obtenez votre devis personnalisé en quelques minutes.</p>
          </div>
          <Link to="/contact" className="btn btn--white">
            Contactez-nous
          </Link>
        </div>
      </section>
    </main>
  );
}
