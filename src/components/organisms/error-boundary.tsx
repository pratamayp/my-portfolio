import { Component, type ErrorInfo, type ReactNode } from 'react';

import ServerErrorPage from '@/pages/server-error-page';

export interface ErrorBoundaryProps {
  children: ReactNode;
  /** Optional key (e.g. current pathname) that resets the boundary when it changes. */
  resetKey?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Catches uncaught render and lazy-chunk errors in child routes and renders
 * the 500 error recovery page.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('Uncaught route error:', error, info.componentStack);
    }
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ServerErrorPage error={this.state.error} onReset={this.handleReset} />
      );
    }

    return this.props.children;
  }
}
