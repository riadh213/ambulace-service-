import React from 'react';
import { render, screen } from '@testing-library/react';
import About from './About';

describe('About', () => {
  it('renders the heading and description', () => {
    render(<About />);
    expect(screen.getByText('Qui sommes-nous')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Une expertise au service de votre réussite' })
    ).toBeInTheDocument();
  });

  it('renders every value with its icon and description', () => {
    const { container } = render(<About />);
    const valeurs = container.querySelectorAll('.about__valeur');
    expect(valeurs).toHaveLength(3);
    ['Intégrité', 'Excellence', 'Écoute'].forEach(title => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
    expect(screen.getByText('Transparence et honnêteté dans chaque interaction.')).toBeInTheDocument();
  });

  it('renders every stat as a value/label pair', () => {
    const { container } = render(<About />);
    const stats = container.querySelectorAll('.about__stat');
    expect(stats).toHaveLength(4);
    expect(stats[0]).toHaveTextContent('2016');
    expect(stats[0]).toHaveTextContent('Année de création');
    expect(screen.getByText('98%')).toBeInTheDocument();
  });

  it('renders the quote attribution', () => {
    render(<About />);
    expect(screen.getByText("— L'équipe Ambulance Life Safe")).toBeInTheDocument();
  });
});
