import React, { useState } from 'react';
import './Contact.css';

const CONTACT_ENDPOINT = process.env.REACT_APP_CONTACT_ENDPOINT;
const CONTACT_EMAIL = 'life.safe97@gmail.com';
const CONTACT_PHONE = '05 63 49 80 19';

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
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');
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

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    if (!CONTACT_ENDPOINT) {
      console.error('REACT_APP_CONTACT_ENDPOINT is not set: the contact form cannot send messages');
      setSubmitError(
        "L'envoi du formulaire n'est pas disponible pour le moment. " +
        `Merci de nous écrire à ${CONTACT_EMAIL} ou de nous appeler au ${CONTACT_PHONE}.`
      );
      return;
    }

    setSending(true);
    setSubmitError('');
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        throw new Error(`Contact endpoint responded with ${res.status} ${res.statusText}`);
      }
      setSent(true);
    } catch (err) {
      console.error('Contact form submission failed:', err);
      setSubmitError(
        "Votre message n'a pas pu être envoyé. Vérifiez votre connexion et réessayez, " +
        `ou appelez-nous au ${CONTACT_PHONE}.`
      );
    } finally {
      setSending(false);
    }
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
                <button className="btn btn--blue" onClick={() => { setSent(false); setSubmitError(''); setForm({ prenom:'',nom:'',email:'',telephone:'',sujet:'',message:'' }); }}>
                  Nouveau message
                </button>
              </div>
            ) : (
              <div className="contact__form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Prénom *</label>
                    <input name="prenom" value={form.prenom} onChange={handleChange} placeholder="Votre prénom" className={errors.prenom ? 'error' : ''} />
                    {errors.prenom && <span className="form-error">{errors.prenom}</span>}
                  </div>
                  <div className="form-group">
                    <label>Nom *</label>
                    <input name="nom" value={form.nom} onChange={handleChange} placeholder="Votre nom" className={errors.nom ? 'error' : ''} />
                    {errors.nom && <span className="form-error">{errors.nom}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="votre@email.com" className={errors.email ? 'error' : ''} />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Téléphone</label>
                    <input name="telephone" value={form.telephone} onChange={handleChange} placeholder="+213 XX XX XX XX" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Sujet</label>
                  <select name="sujet" value={form.sujet} onChange={handleChange}>
                    <option value="">Choisir un sujet…</option>
                    {sujets.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Décrivez votre demande…" className={errors.message ? 'error' : ''} />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>
                {submitError && (
                  <p className="contact__submit-error" role="alert">{submitError}</p>
                )}
                <button className="btn btn--blue btn--lg" style={{width:'100%'}} onClick={handleSubmit} disabled={sending}>
                  {sending ? 'Envoi en cours…' : 'Envoyer le message →'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
