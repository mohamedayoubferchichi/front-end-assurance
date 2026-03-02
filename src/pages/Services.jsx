import { Link } from 'react-router-dom';
import './Services.css';

const services = [
  {
    icon: '🚗',
    title: 'Assurance Auto',
    features: [
      'Responsabilité civile obligatoire',
      'Garantie vol et incendie',
      'Tous risques avec franchise modulable',
      'Assistance 0 km incluse',
      'Protection du conducteur',
    ],
    price: 'À partir de 15 €/mois',
  },
  {
    icon: '🏠',
    title: 'Assurance Habitation',
    features: [
      'Dégâts des eaux et incendie',
      'Vol et vandalisme',
      'Responsabilité civile vie privée',
      'Protection des équipements électroniques',
      'Relogement d\'urgence',
    ],
    price: 'À partir de 12 €/mois',
  },
  {
    icon: '💊',
    title: 'Assurance Santé',
    features: [
      'Remboursement consultations et soins',
      'Optique et dentaire renforcés',
      'Maternité et prévention',
      'Médecine douce prise en charge',
      'Téléconsultation médicale 24/7',
    ],
    price: 'À partir de 30 €/mois',
  },
  {
    icon: '❤️',
    title: 'Assurance Vie',
    features: [
      'Capitalisation et épargne',
      'Garantie décès et invalidité',
      'Rente viagère optionnelle',
      'Avantages fiscaux',
      'Transmission de patrimoine',
    ],
    price: 'À partir de 50 €/mois',
  },
  {
    icon: '🏢',
    title: 'Assurance Professionnelle',
    features: [
      'Responsabilité civile professionnelle',
      'Protection des locaux et matériels',
      'Garantie perte d\'exploitation',
      'Cyber-risques couverts',
      'Protection juridique',
    ],
    price: 'À partir de 40 €/mois',
  },
  {
    icon: '✈️',
    title: 'Assurance Voyage',
    features: [
      'Annulation et interruption de voyage',
      'Rapatriement médical',
      'Bagages et retards',
      'Assistance à l\'étranger',
      'Sports et loisirs couverts',
    ],
    price: 'À partir de 5 €/voyage',
  },
];

export default function Services() {
  return (
    <main className="services-page">
      <section className="page-hero">
        <div className="section-container">
          <h1>Nos Services d&apos;Assurance</h1>
          <p>
            Découvrez nos solutions complètes pour protéger ce qui compte le plus
            pour vous.
          </p>
        </div>
      </section>

      <section className="services-list">
        <div className="section-container">
          <div className="services-grid">
            {services.map(({ icon, title, features, price }) => (
              <div key={title} className="service-card">
                <div className="service-card__header">
                  <span className="service-card__icon">{icon}</span>
                  <h2 className="service-card__title">{title}</h2>
                </div>
                <ul className="service-card__features">
                  {features.map((f) => (
                    <li key={f}>
                      <span className="check">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <div className="service-card__footer">
                  <span className="service-card__price">{price}</span>
                  <Link to="/contact" className="btn btn--primary btn--sm">
                    Devis gratuit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
