import React from 'react';
import './Footer.css';

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <div className="footer__logo">
              <span>Ambulance Life Safe</span>
            </div>
            <p className="footer__tagline">
              Transport sanitaire sur tout le territoire algérien.
            </p>
          </div>
          <div className="footer__nav">
            <p className="footer__nav-title">Navigation</p>
            {['accueil','services','contact'].map(id => (
              <button key={id} className="footer__nav-link" onClick={() => scrollTo(id)}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>
          <div className="footer__contact">
            <p className="footer__nav-title">Contact</p>
            <p>📍 Alger, Algérie</p>
            <a href="tel:0563498019">📞 05 63 49 80 19</a>
            <a href="tel:0776838247">📞 07 76 83 82 47</a>
            <a href="mailto:life.safe97@gmail.com">✉️ life.safe97@gmail.com</a>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Ambulance Life Safe. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
