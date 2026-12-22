import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('DGroup runtime recovery', error, info);
    const endpoint = import.meta.env.VITE_ERROR_MONITOR_URL;
    if (endpoint && typeof navigator !== 'undefined') {
      navigator.sendBeacon?.(endpoint, JSON.stringify({ message: error.message, stack: error.stack, componentStack: info.componentStack, path: window.location.pathname }));
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return <section className="discovery-error-boundary"><span className="section-kicker">DGroup / recovery</span><h2>The platform is recalibrating.</h2><p>We protected the session. Refresh the page to restore the operating view.</p><details><summary>Preview error details</summary><pre>{this.state.error?.message}</pre></details><button type="button" className="primary-button" onClick={() => window.location.reload()}>Reload platform</button></section>;
  }
}
