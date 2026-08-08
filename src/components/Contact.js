import React, { useState } from 'react';
import FormField from './FormField';
import { CONTACT } from '../constants/site';
import './Contact.css';

const sujets = [
  'Demande d\'information',
  'Prise de rendez-vous',
  'Devis',
  'Réclamation',
  'Autre',
];

const EMPTY_FORM = {
  prenom: '', nom: '', email: '', telephone: '', sujet: '', message: ''
};

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.prenom.trim()) e.prenom = 'Champ requis';
    if (!form.nom.trim()) e.nom = 'Champ requis';
    if (!form.email.includes('@')) e.email = 'Email invalide';
    if (!form.message.trim()) e.message = 'Champ requis';
    return e;
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(er => ({ ...er, [e.target.name]: '' }));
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
                  <p className="contact__info-val">{CONTACT.address}</p>
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact__info-icon">📞</span>
                <div>
                  <p className="contact__info-label">Téléphone</p>
                  {CONTACT.phones.map((p, i) => (
                    <React.Fragment key={p.tel}>
                      {i > 0 && <br />}
                      <a className="contact__info-val contact__info-link" href={`tel:${p.tel}`}>{p.display}</a>
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="contact__info-item">
                <span className="contact__info-icon">✉️</span>
                <div>
                  <p className="contact__info-label">Email</p>
                  <a className="contact__info-val contact__info-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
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
                <button className="btn btn--blue" onClick={() => { setSent(false); setForm(EMPTY_FORM); }}>
                  Nouveau message
                </button>
              </div>
            ) : (
              <div className="contact__form">
                <div className="form-row">
                  <FormField label="Prénom *" name="prenom" value={form.prenom} onChange={handleChange} error={errors.prenom} placeholder="Votre prénom" />
                  <FormField label="Nom *" name="nom" value={form.nom} onChange={handleChange} error={errors.nom} placeholder="Votre nom" />
                </div>
                <div className="form-row">
                  <FormField label="Email *" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="votre@email.com" />
                  <FormField label="Téléphone" name="telephone" value={form.telephone} onChange={handleChange} placeholder="+213 XX XX XX XX" />
                </div>
                <FormField as="select" label="Sujet" name="sujet" value={form.sujet} onChange={handleChange} placeholder="Choisir un sujet…" options={sujets} />
                <FormField as="textarea" label="Message *" name="message" rows={5} value={form.message} onChange={handleChange} error={errors.message} placeholder="Décrivez votre demande…" />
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
