import React, { Component } from 'react'
import { v4 as uuidv4 } from 'uuid';

type Props = {
  data: string[],
  callback: Function
};
type State = any;

export default class SlideChoose extends Component<Props, State> {
  uuid_mass: string[];
  constructor(props: Props) {
    super(props)
    this.state = {
      sr_choose: 0
    }
    this.uuid_mass = [];
    for (let i = 0; i < this.props.data.length; ++i) {
      this.uuid_mass.push(uuidv4());
    }
  }

  render() {
    return (
      <div className="choose_br">
        <div className="move_segment" style={{ transform: `translateX(${this.state.sr_choose * 100}%) scaleY(0.9)`, }}></div>
        {this.props.data.map((name: string, i: number) => {
          return (
            <React.Fragment key={i}>
              <input className="radio_button"
                type="radio"
                name="seach_choose"
                id={this.uuid_mass[i]}
                onChange={() => {
                  this.props.callback({
                    sr_choose: name
                  });
                  this.setState({ sr_choose: i })
                }}
              />
              <label htmlFor={this.uuid_mass[i]}>{name}</label>
            </React.Fragment>
          )
        })}
      </div>
    )
  }
}