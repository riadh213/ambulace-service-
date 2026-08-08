import React from 'react';
import './ErrorBoundary.css';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled error in React tree:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div className="error-boundary" role="alert">
        <h1 className="error-boundary__title">Une erreur est survenue</h1>
        <p className="error-boundary__desc">
          Le site n'a pas pu s'afficher correctement. Vous pouvez nous joindre directement au{' '}
          <a href="tel:0563498019">05 63 49 80 19</a>.
        </p>
        <p className="error-boundary__detail">{this.state.error.message}</p>
        <button className="btn btn--blue" onClick={() => window.location.reload()}>
          Recharger la page
        </button>
      </div>
    );
  }
}
