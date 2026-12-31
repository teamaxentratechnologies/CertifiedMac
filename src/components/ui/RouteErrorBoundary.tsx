import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  resetKey?: string;
}

interface State {
  hasError: boolean;
}

/**
 * Protects lazy route transitions from blank screens if a network hiccup or
 * stale deployment interrupts dynamic chunk loading.
 */
export class RouteErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: Props) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error handled gracefully by fallback UI without noisy console telemetry
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[75vh] bg-[#070709] text-white flex flex-col items-center justify-center px-6 pt-24 pb-20 text-center">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#2997FF] mb-3">
            Navigation Recovery
          </p>
          <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-semibold tracking-tight">
            Unable to load this page.
          </h1>
          <p className="mt-3 text-[15px] text-white/65 max-w-[440px]">
            A network interruption may have paused the page module. Refresh to continue exploring Certified Mac.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload Page</span>
            </button>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                window.location.hash = '#/';
              }}
              className="px-5 py-2.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-[13px] font-medium transition-colors cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
