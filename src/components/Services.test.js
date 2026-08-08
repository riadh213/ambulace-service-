import React from 'react';
import { render, screen } from '@testing-library/react';
import Services from './Services';

describe('Services', () => {
  it('renders the section header', () => {
    render(<Services />);
    expect(screen.getByText('Nos services')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ambulance Life Safe' })).toBeInTheDocument();
  });

  it('renders a card for every service', () => {
    const { container } = render(<Services />);
    const titles = [
      'Radiothérapie',
      'Chimiothérapie',
      'Dialyse',
      'Trajet hôpital à hôpital',
      'Trajet domicile à hôpital',
    ];
    titles.forEach(title => {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    });
    expect(container.querySelectorAll('.service-card')).toHaveLength(titles.length);
  });

  it('renders the tag only on the tagged service', () => {
    const { container } = render(<Services />);
    const tags = container.querySelectorAll('.service-card__tag');
    expect(tags).toHaveLength(1);
    expect(tags[0]).toHaveTextContent('Populaire');
    expect(tags[0].closest('.service-card')).toHaveTextContent('Radiothérapie');
  });
});
