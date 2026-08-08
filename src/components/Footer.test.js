import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Footer from './Footer';

describe('Footer', () => {
  it('renders brand, tagline and contact links', () => {
    render(<Footer />);
    expect(screen.getByText('Ambulance Life Safe')).toBeInTheDocument();
    expect(screen.getByText('Transport sanitaire sur tout le territoire algérien.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /05 63 49 80 19/ })).toHaveAttribute('href', 'tel:0563498019');
    expect(screen.getByRole('link', { name: /07 76 83 82 47/ })).toHaveAttribute('href', 'tel:0776838247');
    expect(screen.getByRole('link', { name: /life.safe97@gmail.com/ })).toHaveAttribute(
      'href',
      'mailto:life.safe97@gmail.com'
    );
  });

  it('renders capitalized navigation links', () => {
    render(<Footer />);
    ['Accueil', 'Services', 'Contact'].forEach(label => {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    });
  });

  it('renders the current year in the copyright', () => {
    render(<Footer />);
    expect(
      screen.getByText(`© ${new Date().getFullYear()} Ambulance Life Safe. Tous droits réservés.`)
    ).toBeInTheDocument();
  });

  it('scrolls to the matching section when a nav link is clicked', async () => {
    const scrollIntoView = jest.fn();
    const services = document.createElement('div');
    services.id = 'services';
    services.scrollIntoView = scrollIntoView;
    document.body.appendChild(services);

    render(<Footer />);
    await userEvent.click(screen.getByRole('button', { name: 'Services' }));

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    document.body.removeChild(services);
  });

  it('does not throw when the target section is missing', async () => {
    render(<Footer />);
    await userEvent.click(screen.getByRole('button', { name: 'Accueil' }));
  });
});
