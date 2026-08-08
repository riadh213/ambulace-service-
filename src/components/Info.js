import React from 'react';
import { BRAND_NAME, SECTION_IDS } from '../constants/site';
import { scrollToSection } from '../utils/scroll';
import './Info.css';

const servicesList = [
  'Transport et évacuation des blessés ou malades aux destinations (hôpital, centre de soins, dialyse, radiologie, laboratoire... et inter wilaya)',
  'Transport par VSL des malades chroniques',
  'Transport de dépouille mortelle',
  'Consultation et soins à domicile',
  'Orientation et conseils médicaux',
];

export default function Info() {
  return (
    <div className="info">
      <div className="container">
        <div className="info__inner">
          <div className="info__content">
            <div className="info__cnas">
              <strong>Ambulance et VLS conventionné avec la CNAS :</strong>
              <p>En tant qu'ambulancier, nous effectuons tout type de transport médicalisé couché ou assis selon la demande. Nous disposons d'une flotte de véhicules sanitaires modernes, respectant toutes les réglementations en vigueur.</p>
            </div>
            <h2 className="info__title">
              Se Rendre à l'hôpital<br />
              <em>et à ses rendez-vous médicaux</em>
            </h2>
            <p className="info__subtitle">
              Une consultation ? Une hospitalisation ? Une rééducation ? Un rapprochement familial ?
            </p>
            <p className="info__desc">
              Faites appel à {BRAND_NAME} pour tous vos trajets médicalisés.
            </p>
          </div>

          <div className="info__services">
            <h3 className="info__services-title">Nos Services</h3>
            <ul className="info__list">
              {servicesList.map((service, i) => (
                <li key={i} className="info__list-item">
                  <span className="info__list-icon">✓</span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <button className="btn btn--blue btn--lg" style={{width:'100%', marginTop:'24px'}} onClick={() => scrollToSection(SECTION_IDS.contact)}>
              Nous Contacter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
