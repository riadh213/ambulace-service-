import React from 'react';
import { BRAND_NAME } from '../constants/site';
import './Services.css';

const services = [
  {
    icon: '🏥',
    title: 'Radiothérapie',
    desc: 'Transport sécurisé pour vos séances de radiothérapie avec un accompagnement adapté.',
    tag: 'Populaire',
  },
  {
    icon: '💊',
    title: 'Chimiothérapie',
    desc: 'Transport sanitaire spécialisé pour les traitements de chimiothérapie.',
  },
  {
    icon: '🩺',
    title: 'Dialyse',
    desc: 'Transport régulier pour vos séances de dialyse en toute sécurité.',
  },
  {
    icon: '🚑',
    title: 'Trajet hôpital à hôpital',
    desc: 'Transferts inter-hospitaliers rapides et sécurisés.',
  },
  {
    icon: '🏠',
    title: 'Trajet domicile à hôpital',
    desc: 'Transport depuis votre domicile vers l\'établissement de santé.',
  },
];

export default function Services() {
  return (
    <div className="services">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Nos services</span>
          <h2 className="section-title">{BRAND_NAME}</h2>
          <p className="section-sub">
            Le service de transport adapté à vos besoins. {BRAND_NAME} est le meilleur choix en terme de transports sanitaires.
          </p>
        </div>

        <div className="services__grid">
          {services.map((s, i) => (
            <div key={i} className="service-card">
              {s.tag && <span className="service-card__tag">{s.tag}</span>}
              <div className="service-card__icon">{s.icon}</div>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
