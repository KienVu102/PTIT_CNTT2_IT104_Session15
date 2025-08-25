import { Component, type ChangeEvent, type FormEvent } from "react";

interface Ex1State {
  email: string;
}

export default class Ex1 extends Component<object, Ex1State> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log(this.state.email);
  };

  render() {
    return (
      <div>
        <p>Ex-1</p>
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="email">Email</label>
          <br />
          <input
            type="email"
            id="email"
            name="email"
            value={this.state.email}
            onChange={this.handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
