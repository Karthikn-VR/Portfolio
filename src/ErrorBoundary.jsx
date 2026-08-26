import React, { Component } from 'react';

/* ============================================================================
   ERROR BOUNDARY — catches render errors anywhere in the tree
   ----------------------------------------------------------------------------
   Prevents entire app whitescreen when a component crashes (e.g., Leaflet map,
   image load failure, etc.). Shows a minimal fallback UI with retry option.
============================================================================ */

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('Portfolio error caught:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          fontFamily: 'Inter, system-ui, sans-serif',
          textAlign: 'center',
          background: '#fcfaf6',
          color: '#0a0a0a'
        }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 600 }}>
            Something went wrong
          </h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '400px', lineHeight: 1.6 }}>
            We caught an error and couldn't render the portfolio. This is usually temporary.
          </p>
          <button
            onClick={this.handleRetry}
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '13px',
              fontWeight: 700,
              padding: '12px 24px',
              border: '1.5px solid #0a0a0a',
              background: '#0a0a0a',
              color: '#fcfaf6',
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => { e.target.style.background = '#fcfaf6'; e.target.style.color = '#0a0a0a'; }}
            onMouseOut={(e) => { e.target.style.background = '#0a0a0a'; e.target.style.color = '#fcfaf6'; }}
          >
            Try Again
          </button>
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <details style={{ marginTop: '2rem', textAlign: 'left', maxWidth: '600px' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 600 }}>Error Details (dev only)</summary>
              <pre style={{
                marginTop: '1rem',
                padding: '1rem',
                background: '#1e1e1e',
                color: '#f5f5f5',
                borderRadius: '6px',
                overflow: 'auto',
                fontSize: '0.85rem',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}>
                {this.state.error.toString()}
                {this.state.errorInfo && '\n\n' + this.state.errorInfo.componentStack}
              </pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}