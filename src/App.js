import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Info from './components/Info';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { NAV_LINKS, SECTION_IDS } from './constants/site';
import './App.css';

export default function App() {
  const [activeSection, setActiveSection] = useState(SECTION_IDS.accueil);

  useEffect(() => {
    const observers = NAV_LINKS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o && o.disconnect());
  }, []);

  return (
    <div className="app">
      <Navbar active={activeSection} />
      <main>
        <section id={SECTION_IDS.accueil}><Hero /></section>
        <section id={SECTION_IDS.services}><Services /></section>
        <section id={SECTION_IDS.info}><Info /></section>
        <section id={SECTION_IDS.contact}><Contact /></section>
      </main>
      <Footer />
    </div>
  );
}
