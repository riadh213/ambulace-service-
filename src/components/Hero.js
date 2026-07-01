import React from 'react';
import heroBg from '../camilo-jimenez-vGu08RYjO-s-unsplash.jpg';
import './Hero.css';


export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="hero">
      <img
        className="hero__bg"
        src={heroBg}
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchPriority="high"
      />
      {/* Geometric background pattern */}
      <svg className="hero__pattern" viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <polygon points="300,20 580,160 580,440 300,580 20,440 20,160" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none"/>
        <polygon points="300,60 540,180 540,420 300,540 60,420 60,180" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none"/>
        <polygon points="300,100 500,200 500,400 300,500 100,400 100,200" stroke="rgba(255,255,255,0.05)" strokeWidth="1" fill="none"/>
        <circle cx="300" cy="300" r="200" stroke="rgba(200,149,42,0.15)" strokeWidth="1" fill="none"/>
        <circle cx="300" cy="300" r="150" stroke="rgba(200,149,42,0.10)" strokeWidth="1" fill="none"/>
        <line x1="100" y1="200" x2="500" y2="400" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
        <line x1="500" y1="200" x2="100" y2="400" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      </svg>

      <div className="container hero__inner">
        {/* Phone banner */}
        <div className="hero__phone-banner">
          <a className="hero__phone-number" href="tel:0563498019">
            <span className="hero__phone-icon">📞</span>
            <span className="hero__phone-text">05 63 49 80 19</span>
          </a>
          <a className="hero__phone-number" href="tel:0776838247">
            <span className="hero__phone-icon">📞</span>
            <span className="hero__phone-text">07 76 83 82 47</span>
          </a>
          <div className="hero__availability">24H / 24 et 7J / 7</div>
        </div>

        {/* Left: text */}
        <div className="hero__content">
          <span className="hero__badge">✦ Ambulance privée</span>
          <h1 className="hero__title">
            Life Safe Service –<br />
            <em>Transport sanitaire</em>
          </h1>
          <p className="hero__desc">
            Transport sanitaire sur tout le territoire algérien.
          </p>
          <div className="hero__actions">
            <button className="btn btn--blue btn--lg" onClick={() => scrollTo('contact')}>
              Nous contacter
            </button>
            <button className="btn btn--outline btn--lg" onClick={() => scrollTo('services')}>
              Nos services
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" onClick={() => scrollTo('services')}>
        <span>Découvrir</span>
        <div className="hero__scroll-line" />
      </div>
    </div>
  );
}
