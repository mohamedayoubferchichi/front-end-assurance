import { useState } from 'react';
import './Contact.css';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Le nom est requis.';
    if (!form.email.trim()) {
      errs.email = "L'email est requis.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "L'adresse email est invalide.";
    }
    if (!form.subject) errs.subject = 'Veuillez choisir un sujet.';
    if (!form.message.trim()) errs.message = 'Le message est requis.';
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
    setForm(initialForm);
  }

  return (
    <main className="contact-page">
      <section className="page-hero">
        <div className="section-container">
          <h1>Contactez-Nous</h1>
          <p>
            Notre équipe est disponible pour répondre à toutes vos questions et
            vous accompagner dans votre projet d&apos;assurance.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="section-container contact-grid">
          {/* Info */}
          <div className="contact-info">
            <h2>Nos Coordonnées</h2>
            {[
              { icon: '📞', label: 'Téléphone', value: '+33 1 23 45 67 89' },
              { icon: '✉️', label: 'Email', value: 'contact@assurancespro.fr' },
              { icon: '📍', label: 'Adresse', value: '12 Rue de la Paix, 75001 Paris' },
              { icon: '🕐', label: 'Horaires', value: 'Lun–Ven : 8h–19h | Sam : 9h–13h' },
            ].map(({ icon, label, value }) => (
              <div key={label} className="contact-info__item">
                <span className="contact-info__icon">{icon}</span>
                <div>
                  <strong>{label}</strong>
                  <p>{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="contact-form-wrapper">
            <h2>Envoyez-nous un message</h2>

            {submitted ? (
              <div className="contact-success" role="alert">
                <span>✅</span>
                <div>
                  <strong>Message envoyé !</strong>
                  <p>
                    Merci de nous avoir contactés. Nous vous répondrons dans les
                    plus brefs délais.
                  </p>
                </div>
                <button
                  className="btn btn--primary btn--sm"
                  onClick={() => setSubmitted(false)}
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Nom complet *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jean Dupont"
                      className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jean@exemple.fr"
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Téléphone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+33 6 00 00 00 00"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Sujet *</label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className={errors.subject ? 'error' : ''}
                    >
                      <option value="">-- Choisir --</option>
                      <option>Devis assurance auto</option>
                      <option>Devis assurance habitation</option>
                      <option>Devis assurance santé</option>
                      <option>Devis assurance vie</option>
                      <option>Question sur un contrat</option>
                      <option>Déclaration de sinistre</option>
                      <option>Autre</option>
                    </select>
                    {errors.subject && (
                      <span className="form-error">{errors.subject}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre besoin..."
                    className={errors.message ? 'error' : ''}
                  />
                  {errors.message && (
                    <span className="form-error">{errors.message}</span>
                  )}
                </div>

                <button type="submit" className="btn btn--primary">
                  Envoyer le message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
