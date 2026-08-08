import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { scrollToSection } from '../utils/scroll';

const links = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateTo = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <button className="navbar__logo" onClick={() => navigateTo('accueil')}>
          <span className="navbar__logo-text">Ambulance Life Safe</span>
        </button>

        {/* Desktop links */}
        <ul className="navbar__links">
          {links.map(l => (
            <li key={l.id}>
              <button
                className={`navbar__link ${active === l.id ? 'navbar__link--active' : ''}`}
                onClick={() => navigateTo(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button className="btn btn--blue navbar__cta" onClick={() => navigateTo('contact')}>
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
        {links.map(l => (
          <button key={l.id} className="navbar__mobile-link" onClick={() => navigateTo(l.id)}>
            {l.label}
          </button>
        ))}
        <button className="btn btn--gold" onClick={() => navigateTo('contact')}>Prendre RDV</button>
      </div>
    </nav>
  );
}
