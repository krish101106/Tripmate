import { Component } from "react";
import Button from "./Button";
export default class PlanningErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <section role="alert" className="wrap-page space-y-4 py-16">
          <h1>Unable to open this page</h1>
          <p>
            Please check that browser storage is available and reload the page.
          </p>
          <Button to="/">Back to Explore</Button>
        </section>
      );
    return this.props.children;
  }
}
