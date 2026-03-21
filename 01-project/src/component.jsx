import React, { Component } from "react";

export class Component1 extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log("Constructor called");
  }
  componentDidMount() {
    console.log("Component1 componentDidMount");
  }
  componentDidUpdate() {
    console.log("Component1 componentDidUpdate");
  }
  componentWillUnmount() {
    console.log("Component1 componentWillUnmount");
  }
  render() {
    return (
      <div>
        <h1>Count: {this.state.count}</h1>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increase
        </button>
      </div>
    );
  }
}
