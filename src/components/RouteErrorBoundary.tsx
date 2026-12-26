import { Component, type ErrorInfo, type ReactNode } from "react";

type RouteErrorBoundaryProps = {
  children: ReactNode;
  resetKey?: string | number;
  fallback?: ReactNode;
};

type RouteErrorBoundaryState = {
  error: Error | null;
};

export default class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): RouteErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[portfolio] Render failure", {
      buildId: __PORTFOLIO_BUILD_ID__,
      name: error.name,
      message: error.message,
      stack: import.meta.env.DEV ? error.stack : undefined,
      componentStack: info.componentStack,
    });
  }

  componentDidUpdate(previousProps: RouteErrorBoundaryProps) {
    if (this.state.error && previousProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  private retry = () => {
    this.setState({ error: null });
  };

  private reload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.error) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;

    return (
      <section
        role="alert"
        aria-labelledby="route-error-title"
        className="flex min-h-dvh w-full items-center justify-center bg-[#0b0c0b] px-5 py-12 text-[#f5f5f2]"
      >
        <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-black/40 p-6 shadow-xl sm:p-8">
          <h1 id="route-error-title" className="text-2xl font-semibold tracking-tight">
            Something didn&apos;t load correctly.
          </h1>
          <p className="mt-3 text-sm leading-6 opacity-75">
            Please try again to continue exploring the portfolio.
          </p>
          {import.meta.env.DEV && (
            <details className="mt-5 rounded-lg border border-white/10 p-3 text-xs">
              <summary className="cursor-pointer font-medium">Error details (development only)</summary>
              <pre className="mt-3 max-h-60 overflow-auto whitespace-pre-wrap break-words">
                {this.state.error.message}{this.state.error.stack ? `\n${this.state.error.stack}` : ""}
              </pre>
            </details>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={this.retry}
              className="rounded-lg bg-[#c6ff3d] px-4 py-2 text-sm font-semibold text-[#10110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={this.reload}
              className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-inherit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6ff3d]"
            >
              Reload page
            </button>
          </div>
        </div>
      </section>
    );
  }
}
