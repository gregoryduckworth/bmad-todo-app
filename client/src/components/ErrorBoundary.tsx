import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-surface p-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-text-primary">
              Something went wrong
            </h1>
            <p className="mt-2 text-text-secondary">
              Please refresh the page to try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-accent px-4 py-2 text-white hover:bg-accent-hover
                focus:outline-none focus:ring-2 focus:ring-accent/50
                transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
