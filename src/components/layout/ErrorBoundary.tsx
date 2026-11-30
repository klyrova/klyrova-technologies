import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '../ui/Button';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application error boundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#050811] px-4 text-center text-[#F8FAFC]">
          <p className="text-sm font-medium text-[#38BDF8]">KLYROVA Technologies</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Something went wrong while loading this page.
          </h1>
          <p className="mt-4 max-w-md text-base text-slate-300">
            Please refresh the page or return to the homepage. If the issue persists, reach us at{' '}
            <a href="mailto:contact@klyrovatech.com" className="underline text-[#38BDF8]">
              contact@klyrovatech.com
            </a>
            .
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button onClick={() => window.location.reload()} variant="primary">
              Reload Page
            </Button>
            <Button href="/" variant="secondary">
              Back to Home
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
