import { Component } from "react";
import "../App.css"; 

class TimeReverse extends Component {
  state = {
    minutes: 0,
    seconds: 0,
  };
  twentyBtn = () => {
    this.setState({
      seconds: 59,
      minutes: 19,
    });
    this.t = setInterval(() => {
      this.setState({
        seconds: this.state.seconds - 1,
      });
      if (this.state.seconds === 0) {
        this.setState({
          minutes: this.state.minutes - 1,
          seconds: 59,
        });
      }
      if (this.state.minutes === 0 && this.state.seconds === 1) {
        clearInterval(this.t);
      }
    }, 1000);

  };


  fortyBtn = () => {

    this.setState({
      seconds: 59,
      minutes: 39,
    });
    this.t = setInterval(() => {
      this.setState({
        seconds: this.state.seconds - 1,
      });
      if (this.state.seconds === 0) {
        this.setState({
          minutes: this.state.minutes - 1,
          seconds: 59,
        });
      }
      if (this.state.minutes === 0 && this.state.seconds === 1) {
        clearInterval(this.t);
      }
    }, 1000);
  };

  sixtyBtn = () => {
   
    this.setState({
      seconds: 59,
      minutes: 59,
    });
    this.t = setInterval(() => {
      this.setState({
        seconds: this.state.seconds - 1,
      });
      if (this.state.seconds === 0) {
        this.setState({
          minutes: this.state.minutes - 1,
          seconds: 59,
        });
      }
      if (this.state.minutes === 0 && this.state.seconds === 1) {
        clearInterval(this.t);
      }
    }, 1000);
  };

  render() {
    return (
      <div className="container">
        <h1>Time Reverse</h1>
        <p>
          {this.state.minutes.toString().padStart(2, "0")}:
          {this.state.seconds.toString().padStart(2, "0")}
        </p>
        <button onClick={this.twentyBtn}>20</button>
        <button onClick={this.fortyBtn}>40</button>
        <button onClick={this.sixtyBtn}>60</button>
      </div>
    );
  }
}
export default TimeReverse;
