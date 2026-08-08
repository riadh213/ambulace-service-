import React, { useState } from 'react';
import './Contact.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PHONE_RE = /^[+0-9][0-9\s().-]{5,19}$/;

const LIMITS = { prenom: 50, nom: 50, email: 254, telephone: 20, message: 2000 };

const sujets = [
  'Demande d\'information',
  'Prise de rendez-vous',
  'Devis',
  'Réclamation',
  'Autre',
];

export default function Contact() {
  const [form, setForm] = useState({
    prenom: '', nom: '', email: '', telephone: '', sujet: '', message: ''
  });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.prenom.trim()) e.prenom = 'Champ requis';
    else if (form.prenom.trim().length > LIMITS.prenom) e.prenom = `Maximum ${LIMITS.prenom} caractères`;
    if (!form.nom.trim()) e.nom = 'Champ requis';
    else if (form.nom.trim().length > LIMITS.nom) e.nom = `Maximum ${LIMITS.nom} caractères`;
    if (!EMAIL_RE.test(form.email.trim()) || form.email.trim().length > LIMITS.email) e.email = 'Email invalide';
    if (form.telephone.trim() && !PHONE_RE.test(form.telephone.trim())) e.telephone = 'Numéro invalide';
    if (form.sujet && !sujets.includes(form.sujet)) e.sujet = 'Sujet invalide';
    if (!form.message.trim()) e.message = 'Champ requis';
    else if (form.message.trim().length > LIMITS.message) e.message = `Maximum ${LIMITS.message} caractères`;
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const limit = LIMITS[name];
    setForm(f => ({ ...f, [name]: limit ? value.slice(0, limit) : value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    // TODO: integrate EmailJS or Formspree here
    setSent(true);
  };

  return (
    <div className="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Parlons-nous</span>
          <h2 className="section-title">Nous contacter</h2>
          <p className="section-sub">
            Une question ? Un projet ? Notre équipe vous répond dans les plus brefs délais.
          </p>
        </div>

        <div className="contact__inner">
          {/* Info */}
          <div className="contact__info">
            <h3 className="contact__info-title">Informations de contact</h3>

            <div className="contact__info-items">
              <div className="contact__info-item">
                <span className="contact__info-icon">📍</span>
                <div>
                  <p className="contact__info-label">Adresse</p>
                  <p className="contact__info-val">Alger, Algérie</p>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact__info-icon">📞</span>
                <div>
                  <p className="contact__info-label">Téléphone</p>
                  <a className="contact__info-val contact__info-link" href="tel:0563498019">05 63 49 80 19</a><br />
                  <a className="contact__info-val contact__info-link" href="tel:0776838247">07 76 83 82 47</a>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact__info-icon">✉️</span>
                <div>
                  <p className="contact__info-label">Email</p>
                  <a className="contact__info-val contact__info-link" href="mailto:life.safe97@gmail.com">life.safe97@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="contact__social">
              <a href="#!" className="contact__social-btn" aria-label="Facebook">f</a>
              <a href="#!" className="contact__social-btn" aria-label="WhatsApp">w</a>
              <a href="#!" className="contact__social-btn" aria-label="Instagram">in</a>
            </div>
          </div>

          {/* Form */}
          <div className="contact__form-wrap">
            {sent ? (
              <div className="contact__success">
                <span className="contact__success-icon">✓</span>
                <h3>Message envoyé !</h3>
                <p>Merci, nous vous répondrons dans les 24h.</p>
                <button className="btn btn--blue" onClick={() => { setSent(false); setForm({ prenom:'',nom:'',email:'',telephone:'',sujet:'',message:'' }); }}>
                  Nouveau message
                </button>
              </div>
            ) : (
              <div className="contact__form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Prénom *</label>
                    <input name="prenom" maxLength={LIMITS.prenom} value={form.prenom} onChange={handleChange} placeholder="Votre prénom" className={errors.prenom ? 'error' : ''} />
                    {errors.prenom && <span className="form-error">{errors.prenom}</span>}
                  </div>
                  <div className="form-group">
                    <label>Nom *</label>
                    <input name="nom" maxLength={LIMITS.nom} value={form.nom} onChange={handleChange} placeholder="Votre nom" className={errors.nom ? 'error' : ''} />
                    {errors.nom && <span className="form-error">{errors.nom}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email *</label>
                    <input type="email" name="email" maxLength={LIMITS.email} value={form.email} onChange={handleChange} placeholder="votre@email.com" className={errors.email ? 'error' : ''} />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Téléphone</label>
                    <input type="tel" name="telephone" maxLength={LIMITS.telephone} value={form.telephone} onChange={handleChange} placeholder="+213 XX XX XX XX" className={errors.telephone ? 'error' : ''} />
                    {errors.telephone && <span className="form-error">{errors.telephone}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label>Sujet</label>
                  <select name="sujet" value={form.sujet} onChange={handleChange}>
                    <option value="">Choisir un sujet…</option>
                    {sujets.map(s => <option key={s}>{s}</option>)}
                  </select>
                  {errors.sujet && <span className="form-error">{errors.sujet}</span>}
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea name="message" rows={5} maxLength={LIMITS.message} value={form.message} onChange={handleChange} placeholder="Décrivez votre demande…" className={errors.message ? 'error' : ''} />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>
                <button className="btn btn--blue btn--lg" style={{width:'100%'}} onClick={handleSubmit}>
                  Envoyer le message →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
