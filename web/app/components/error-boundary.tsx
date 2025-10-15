import { Component, type ReactNode } from "react";
import { Button } from "./ui/button";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-8 px-4">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-destructive">
              Something went wrong
            </h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            {import.meta.env.DEV && this.state.error && (
              <details className="text-left max-w-2xl">
                <summary className="cursor-pointer text-sm text-muted-foreground">
                  Error details (dev only)
                </summary>
                <pre className="mt-2 p-4 bg-muted rounded-md text-xs overflow-x-auto">
                  <code>{this.state.error.message}</code>
                  {this.state.error.stack && (
                    <>
                      <br />
                      <code>{this.state.error.stack}</code>
                    </>
                  )}
                </pre>
              </details>
            )}
          </div>
          <Button onClick={() => window.location.reload()}>Refresh Page</Button>
        </div>
      );
    }

    return this.props.children;
  }
}
