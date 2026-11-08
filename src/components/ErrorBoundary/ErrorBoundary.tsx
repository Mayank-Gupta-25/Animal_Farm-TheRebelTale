import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-charcoal text-parchment flex flex-col items-center justify-center p-8 text-center gap-6">
          <p className="text-xs font-mono uppercase tracking-widest text-barn">
            Application Recovery
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold">
            Something disturbed the pasture
          </h1>
          <p className="text-sm text-parchment/70 max-w-md font-mono">
            {this.state.errorMessage || 'An unexpected rendering issue occurred.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.assign('/')}
            className="px-5 py-2.5 rounded bg-barn text-parchment text-sm font-medium hover:bg-barn-light transition-colors"
          >
            Return to Manor Farm
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

