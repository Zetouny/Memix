import { Component } from "react";
import { createRoot } from "react-dom/client";
import "@/index.css";
import App from "@/App.jsx";
import AppWrapper from "@/AppWrapper";
import { BrowserRouter as Router } from "react-router-dom";

class RootErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("ROOT_BOUNDARY_ERROR:", error, info.componentStack);
    this.setState({ info });
  }
  render() {
    if (this.state.error) {
      return (
        <pre style={{ color: "#fff", background: "#111", padding: 16, whiteSpace: "pre-wrap" }}>
          {String(this.state.error)}
          {"\n"}
          {this.state.info?.componentStack}
        </pre>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById("root");
if (!rootEl) {
  console.error("ROOT_ELEMENT_MISSING");
} else {
  createRoot(rootEl).render(
    <RootErrorBoundary>
      <Router>
        <AppWrapper>
          <App />
        </AppWrapper>
      </Router>
    </RootErrorBoundary>
  );
}
