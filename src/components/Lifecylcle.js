import React from "react";

class LifeCycle extends React.Component {
  constructor() {
    super();
    this.state = {
      counter: 0,
    };
  }

  componentDidMount() {
    // Called once when the component is mounted
   if (!this.interval) {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        counter: prevState.counter + 1,
      }));
    }, 1000);} else {console.log("there is already interval")}
    
  }
 
  render() {
    return (
      <div>
        <p>counter is :{this.state.counter}</p>
      </div>
    );
  }
}

export default LifeCycle;
