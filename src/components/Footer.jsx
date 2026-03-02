import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <span className="footer__logo">🛡️ AssurancesPro</span>
          <p className="footer__tagline">
            Votre protection, notre priorité depuis 1995.
          </p>
        </div>

        <div className="footer__links">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/services">Nos Services</Link></li>
            <li><Link to="/about">À Propos</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__links">
          <h4>Services</h4>
          <ul>
            <li><Link to="/services">Assurance Auto</Link></li>
            <li><Link to="/services">Assurance Habitation</Link></li>
            <li><Link to="/services">Assurance Santé</Link></li>
            <li><Link to="/services">Assurance Vie</Link></li>
          </ul>
        </div>

        <div className="footer__contact">
          <h4>Contact</h4>
          <p>📞 +33 1 23 45 67 89</p>
          <p>✉️ contact@assurancespro.fr</p>
          <p>📍 12 Rue de la Paix, Paris</p>
        </div>
      </div>
      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} AssurancesPro. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
