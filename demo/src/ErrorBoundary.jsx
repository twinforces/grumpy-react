import { Component } from "react";

/** Production has no overlay; a throw in QueryGate used to leave #root empty. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <pre className="whitespace-pre-wrap p-6 text-sm text-amber-300">
          {String(this.state.error && this.state.error.stack
            ? this.state.error.stack
            : this.state.error)}
        </pre>
      );
    }
    return this.props.children;
  }
}
