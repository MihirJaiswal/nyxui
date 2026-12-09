"use client";

import { Component, type ReactNode, type ErrorInfo } from "react";
import { AlertCircle } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";

interface ErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, info);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          message={this.state.error?.message}
          onReset={this.props.onReset ? this.handleReset : undefined}
        />
      );
    }

    return this.props.children;
  }
}

/** Fallback UI; a function component so it can read the dictionary. */
function ErrorFallback({
  message,
  onReset,
}: {
  message?: string;
  onReset?: () => void;
}): React.ReactElement {
  const t = useT();
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <div className="text-center max-w-md">
        <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">
          {t.global.errorBoundary.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {message || t.global.errorBoundary.fallbackMessage}
        </p>
        {onReset && (
          <button
            onClick={onReset}
            className="px-4 py-2 bg-brand text-brand-foreground rounded-md text-sm hover:bg-brand/90"
          >
            {t.global.errorBoundary.reset}
          </button>
        )}
      </div>
    </div>
  );
}
