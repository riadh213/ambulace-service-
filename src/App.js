import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Info from './components/Info';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      console.error('IntersectionObserver unavailable: navigation highlighting is disabled');
      return undefined;
    }

    const sections = ['accueil', 'services', 'contact'];
    const observers = sections.map(id => {
      const el = document.getElementById(id);
      if (!el) {
        console.error(`Section "${id}" not found: it will never be highlighted in the navbar`);
        return null;
      }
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
        <section id="accueil"><Hero /></section>
        <section id="services"><Services /></section>
        <section id="info"><Info /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  );
}
