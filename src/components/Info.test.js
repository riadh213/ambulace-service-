import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Info from './Info';

describe('Info', () => {
  it('renders the CNAS block and titles', () => {
    render(<Info />);
    expect(screen.getByText(/conventionné avec la CNAS/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Se Rendre à l'hôpital/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nos Services' })).toBeInTheDocument();
  });

  it('lists every service item', () => {
    const { container } = render(<Info />);
    expect(container.querySelectorAll('.info__list-item')).toHaveLength(5);
    expect(screen.getByText('Transport de dépouille mortelle')).toBeInTheDocument();
    expect(screen.getByText('Consultation et soins à domicile')).toBeInTheDocument();
  });

  it('scrolls to the contact section when the CTA is clicked', async () => {
    const scrollIntoView = jest.fn();
    const contact = document.createElement('div');
    contact.id = 'contact';
    contact.scrollIntoView = scrollIntoView;
    document.body.appendChild(contact);

    render(<Info />);
    await userEvent.click(screen.getByRole('button', { name: 'Nous Contacter' }));

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    document.body.removeChild(contact);
  });

  it('does not throw when the contact section is missing', async () => {
    render(<Info />);
    await userEvent.click(screen.getByRole('button', { name: 'Nous Contacter' }));
  });
});
