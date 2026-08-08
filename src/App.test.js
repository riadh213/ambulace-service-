import React from 'react';
import { render, screen, act } from '@testing-library/react';
import App from './App';

let observers;

class MockIntersectionObserver {
  constructor(callback, options) {
    this.callback = callback;
    this.options = options;
    this.observed = [];
    this.disconnect = jest.fn();
    observers.push(this);
  }

  observe(el) {
    this.observed.push(el);
  }

  trigger(isIntersecting) {
    act(() => this.callback([{ isIntersecting }]));
  }
}

describe('App', () => {
  beforeEach(() => {
    observers = [];
    window.IntersectionObserver = MockIntersectionObserver;
  });

  it('renders every section in order', () => {
    const { container } = render(<App />);
    ['accueil', 'services', 'info', 'contact'].forEach(id => {
      expect(container.querySelector(`section#${id}`)).toBeInTheDocument();
    });
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('observes the three tracked sections with a 0.4 threshold', () => {
    render(<App />);
    expect(observers).toHaveLength(3);
    observers.forEach(o => {
      expect(o.options).toEqual({ threshold: 0.4 });
      expect(o.observed).toHaveLength(1);
    });
    expect(observers.map(o => o.observed[0].id)).toEqual(['accueil', 'services', 'contact']);
  });

  it('defaults the active navbar link to accueil', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.navbar__link--active')).toHaveTextContent('Accueil');
  });

  it('updates the active link when a section becomes visible', () => {
    const { container } = render(<App />);
    observers[1].trigger(true);
    expect(container.querySelector('.navbar__link--active')).toHaveTextContent('Services');
  });

  it('keeps the active link when a section is not intersecting', () => {
    const { container } = render(<App />);
    observers[1].trigger(false);
    expect(container.querySelector('.navbar__link--active')).toHaveTextContent('Accueil');
  });

  it('skips sections that are not in the document', () => {
    jest.spyOn(document, 'getElementById').mockReturnValue(null);
    render(<App />);
    expect(observers).toHaveLength(0);
    document.getElementById.mockRestore();
  });

  it('disconnects all observers on unmount', () => {
    const { unmount } = render(<App />);
    const created = [...observers];
    unmount();
    created.forEach(o => expect(o.disconnect).toHaveBeenCalled());
  });
});
