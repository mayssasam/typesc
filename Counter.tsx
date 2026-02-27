import React, { Component } from 'react';

// 1) Define the shape of this component's state
interface CounterState {
  count: number; // count is always a number
}

// 2) No props are needed, so props type is {}
class Counter extends Component<{}, CounterState> {
  // 3) Initialize state with correct type
  state: CounterState = {
    count: 0,
  };

  // 4) Typed class method for incrementing count
  increment = (): void => {
    // Use prevState to avoid stale state issues
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
