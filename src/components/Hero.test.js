import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Hero from './Hero';

const mockSection = (id) => {
  const el = document.createElement('div');
  el.id = id;
  el.scrollIntoView = jest.fn();
  document.body.appendChild(el);
  return el;
};

describe('Hero', () => {
  afterEach(() => {
    document.querySelectorAll('body > div[id]').forEach(el => el.remove());
  });

  it('renders the title, badge and description', () => {
    render(<Hero />);
    expect(screen.getByText('✦ Ambulance privée')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Life Safe Service');
    expect(screen.getByText('Transport sanitaire sur tout le territoire algérien.')).toBeInTheDocument();
  });

  it('renders both phone links and the availability banner', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: /05 63 49 80 19/ })).toHaveAttribute('href', 'tel:0563498019');
    expect(screen.getByRole('link', { name: /07 76 83 82 47/ })).toHaveAttribute('href', 'tel:0776838247');
    expect(screen.getByText('24H / 24 et 7J / 7')).toBeInTheDocument();
  });

  it('renders the decorative background image as hidden from assistive tech', () => {
    const { container } = render(<Hero />);
    const bg = container.querySelector('.hero__bg');
    expect(bg).toHaveAttribute('aria-hidden', 'true');
    expect(bg).toHaveAttribute('alt', '');
  });

  it('scrolls to contact from the primary CTA', async () => {
    const contact = mockSection('contact');
    render(<Hero />);
    await userEvent.click(screen.getByRole('button', { name: 'Nous contacter' }));
    expect(contact.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
  });

  it('scrolls to services from the secondary CTA and the scroll indicator', async () => {
    const services = mockSection('services');
    render(<Hero />);
    await userEvent.click(screen.getByRole('button', { name: 'Nos services' }));
    await userEvent.click(screen.getByText('Découvrir'));
    expect(services.scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it('does not throw when target sections are missing', async () => {
    render(<Hero />);
    await userEvent.click(screen.getByRole('button', { name: 'Nous contacter' }));
  });
});
