import React, { useState, useEffect } from 'react';
import { BRAND_NAME, NAV_LINKS, SECTION_IDS } from '../constants/site';
import { scrollToSection } from '../utils/scroll';
import './Navbar.css';

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <button className="navbar__logo" onClick={() => goTo(SECTION_IDS.accueil)}>
          <span className="navbar__logo-text">{BRAND_NAME}</span>
        </button>

        {/* Desktop links */}
        <ul className="navbar__links">
          {NAV_LINKS.map(l => (
            <li key={l.id}>
              <button
                className={`navbar__link ${active === l.id ? 'navbar__link--active' : ''}`}
                onClick={() => goTo(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button className="btn btn--blue navbar__cta" onClick={() => goTo(SECTION_IDS.contact)}>
          Prendre RDV
        </button>

        {/* Burger */}
        <button
          className={`navbar__burger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        {NAV_LINKS.map(l => (
          <button key={l.id} className="navbar__mobile-link" onClick={() => goTo(l.id)}>
            {l.label}
          </button>
        ))}
        <button className="btn btn--gold" onClick={() => goTo(SECTION_IDS.contact)}>Prendre RDV</button>
      </div>
    </nav>
  );
}
