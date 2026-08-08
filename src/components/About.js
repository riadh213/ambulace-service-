import React from 'react';
import { BRAND_NAME } from '../constants/site';
import './About.css';

const chiffres = [
  { value: '2016', label: 'Année de création' },
  { value: '200+', label: 'Clients accompagnés' },
  { value: '15+', label: 'Wilayas couvertes' },
  { value: '98%', label: 'Satisfaction client' },
];

const valeurs = [
  { icon: '⚖️', title: 'Intégrité', desc: 'Transparence et honnêteté dans chaque interaction.' },
  { icon: '🎯', title: 'Excellence', desc: 'Un standard élevé dans chaque prestation.' },
  { icon: '💬', title: 'Écoute', desc: 'Vos besoins au cœur de notre démarche.' },
];

export default function About() {
  return (
    <div className="about">
      <div className="container">
        <div className="about__inner">
          {/* Left */}
          <div className="about__left">
            <span className="section-eyebrow" style={{color:'var(--gold-light)'}}>Qui sommes-nous</span>
            <h2 className="section-title" style={{color:'var(--white)', textAlign:'left'}}>
              Une expertise au service de votre réussite
            </h2>
            <p className="about__desc">
              Fondée en 2016, {BRAND_NAME} est une structure algérienne dédiée à l'accompagnement des
              particuliers et des entreprises dans leurs projets. Notre équipe pluridisciplinaire
              allie rigueur, proximité et innovation pour vous offrir les meilleures solutions.
            </p>
            <div className="about__valeurs">
              {valeurs.map((v, i) => (
                <div key={i} className="about__valeur">
                  <span className="about__valeur-icon">{v.icon}</span>
                  <div>
                    <p className="about__valeur-title">{v.title}</p>
                    <p className="about__valeur-desc">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: stats grid */}
          <div className="about__right">
            <div className="about__stats">
              {chiffres.map((c, i) => (
                <div key={i} className="about__stat">
                  <span className="about__stat-value">{c.value}</span>
                  <span className="about__stat-label">{c.label}</span>
                </div>
              ))}
            </div>
            <div className="about__quote">
              <p>"Notre mission : simplifier votre quotidien avec des solutions fiables et accessibles."</p>
              <span>— L'équipe {BRAND_NAME}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
