import { Component } from "react";

interface Date {
  range: string;
  submittedRange: string;
}

export default class Ex2 extends Component<object, Date> {
  constructor(props: Date) {
    super(props);
    this.state = {
      range: "",
      submittedRange: "",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ range: e.target.value });
  };

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    this.setState({ submittedRange: this.state.range });
  };

  render() {
    return (
      <div>
        <p>Ex-4</p>
        <form action="" onSubmit={this.handleSubmit}>
          <p>Tiến độ hoàn thành: {this.state.submittedRange}%</p>
          <input
            type="range"
            value={this.state.range}
            onChange={this.handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
