import React from 'react';
import { BRAND_NAME, CONTACT, NAV_LINKS } from '../constants/site';
import { scrollToSection } from '../utils/scroll';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <div className="footer__logo">
              <span>{BRAND_NAME}</span>
            </div>
            <p className="footer__tagline">
              Transport sanitaire sur tout le territoire algérien.
            </p>
          </div>
          <div className="footer__nav">
            <p className="footer__nav-title">Navigation</p>
            {NAV_LINKS.map(l => (
              <button key={l.id} className="footer__nav-link" onClick={() => scrollToSection(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
          <div className="footer__contact">
            <p className="footer__nav-title">Contact</p>
            <p>📍 {CONTACT.address}</p>
            {CONTACT.phones.map(p => (
              <a key={p.tel} href={`tel:${p.tel}`}>📞 {p.display}</a>
            ))}
            <a href={`mailto:${CONTACT.email}`}>✉️ {CONTACT.email}</a>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {BRAND_NAME}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
