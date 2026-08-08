import React from 'react';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from './Navbar';

const mockSection = (id) => {
  const el = document.createElement('div');
  el.id = id;
  el.scrollIntoView = jest.fn();
  document.body.appendChild(el);
  return el;
};

const scrollWindowTo = (y) => {
  act(() => {
    window.scrollY = y;
    window.dispatchEvent(new Event('scroll'));
  });
};

describe('Navbar', () => {
  afterEach(() => {
    document.querySelectorAll('body > div[id]').forEach(el => el.remove());
    window.scrollY = 0;
  });

  it('renders the logo, links and CTAs', () => {
    render(<Navbar active="accueil" />);
    expect(screen.getByText('Ambulance Life Safe')).toBeInTheDocument();
    ['Accueil', 'Services', 'Contact'].forEach(label => {
      expect(screen.getAllByRole('button', { name: label }).length).toBeGreaterThan(0);
    });
    expect(screen.getAllByRole('button', { name: 'Prendre RDV' })).toHaveLength(2);
  });

  it('marks the active desktop link', () => {
    const { container } = render(<Navbar active="services" />);
    const active = container.querySelectorAll('.navbar__link--active');
    expect(active).toHaveLength(1);
    expect(active[0]).toHaveTextContent('Services');
  });

  it('adds the scrolled modifier past the threshold and removes it below', () => {
    const { container } = render(<Navbar active="accueil" />);
    const nav = container.querySelector('.navbar');
    expect(nav).not.toHaveClass('navbar--scrolled');

    scrollWindowTo(100);
    expect(nav).toHaveClass('navbar--scrolled');

    scrollWindowTo(10);
    expect(nav).not.toHaveClass('navbar--scrolled');
  });

  it('removes the scroll listener on unmount', () => {
    const removeSpy = jest.spyOn(window, 'removeEventListener');
    const { unmount } = render(<Navbar active="accueil" />);
    unmount();
    expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    removeSpy.mockRestore();
  });

  it('toggles the mobile menu with the burger button', async () => {
    const { container } = render(<Navbar active="accueil" />);
    const burger = screen.getByRole('button', { name: 'Menu' });
    const mobile = container.querySelector('.navbar__mobile');

    expect(mobile).not.toHaveClass('navbar__mobile--open');
    await userEvent.click(burger);
    expect(mobile).toHaveClass('navbar__mobile--open');
    expect(burger).toHaveClass('open');
    await userEvent.click(burger);
    expect(mobile).not.toHaveClass('navbar__mobile--open');
  });

  it('scrolls to a section and closes the mobile menu on link click', async () => {
    const contact = mockSection('contact');
    const { container } = render(<Navbar active="accueil" />);
    const mobile = container.querySelector('.navbar__mobile');

    await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(mobile).toHaveClass('navbar__mobile--open');

    const mobileLinks = mobile.querySelectorAll('.navbar__mobile-link');
    await userEvent.click(mobileLinks[mobileLinks.length - 1]);

    expect(contact.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    expect(mobile).not.toHaveClass('navbar__mobile--open');
  });

  it('scrolls to a section from a desktop link', async () => {
    const services = mockSection('services');
    const { container } = render(<Navbar active="accueil" />);
    await userEvent.click(container.querySelectorAll('.navbar__link')[1]);
    expect(services.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
  });

  it('scrolls to contact from both CTAs', async () => {
    const contact = mockSection('contact');
    render(<Navbar active="accueil" />);
    const ctas = screen.getAllByRole('button', { name: 'Prendre RDV' });
    await userEvent.click(ctas[0]);
    await userEvent.click(ctas[1]);
    expect(contact.scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it('scrolls to accueil when the logo is clicked', async () => {
    const accueil = mockSection('accueil');
    render(<Navbar active="services" />);
    await userEvent.click(screen.getByText('Ambulance Life Safe'));
    expect(accueil.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
  });

  it('does not throw when the target section is missing', async () => {
    render(<Navbar active="accueil" />);
    await userEvent.click(screen.getAllByRole('button', { name: 'Prendre RDV' })[0]);
  });
});
