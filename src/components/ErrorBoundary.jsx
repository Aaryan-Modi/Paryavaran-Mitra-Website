import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Log to console in development; wire to Sentry / error monitor in production
    console.error("[ErrorBoundary] Uncaught render error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            gap: "1rem",
            padding: "2rem",
            textAlign: "center",
            background: "#fafafa",
          }}
        >
          <p style={{ fontSize: "3rem", margin: 0 }}>⚠️</p>
          <h1 style={{ margin: 0, fontSize: "1.5rem", color: "#1a1a1a" }}>
            Something went wrong
          </h1>
          <p style={{ maxWidth: "400px", color: "#555", margin: 0 }}>
            An unexpected error occurred. Our team has been notified. Please try
            refreshing the page.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: "0.6rem 1.5rem",
                background: "#3a5a40",
                color: "#fff",
                border: "none",
                borderRadius: "0.375rem",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Refresh Page
            </button>
            <a
              href="/"
              style={{
                padding: "0.6rem 1.5rem",
                background: "transparent",
                color: "#3a5a40",
                border: "1.5px solid #3a5a40",
                borderRadius: "0.375rem",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Go Home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;