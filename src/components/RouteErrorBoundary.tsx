import { Component, type ErrorInfo, type ReactNode } from "react";

type RouteErrorBoundaryProps = {
  children: ReactNode;
  resetKey?: string | number;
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
    if (import.meta.env.DEV) {
      console.error("A route or portfolio section failed to render:", error, info.componentStack);
    } else {
      console.error("A route or portfolio section failed to render.", error.name);
    }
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

    return (
      <section
        role="alert"
        aria-labelledby="route-error-title"
        className="flex min-h-[60vh] w-full items-center justify-center bg-[var(--background)] px-5 py-12 text-[var(--foreground)]"
      >
        <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-black/40 p-6 shadow-xl sm:p-8">
          <h1 id="route-error-title" className="text-2xl font-semibold tracking-tight">
            This page couldn&apos;t load
          </h1>
          <p className="mt-3 text-sm leading-6 opacity-75">
            An unexpected error interrupted this page. You can try again or reload the site.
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
