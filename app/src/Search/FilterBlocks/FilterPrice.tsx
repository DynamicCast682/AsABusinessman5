import React, { Component } from 'react'
import './scss/Filter.scss'
import { RealtyObjectsRequest } from '../Types'
import lodash from 'lodash'
type Props = {
  filter_props: RealtyObjectsRequest
  FilterCallback: Function
}


type State = any;

export default class FilterPrice extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      fromDisplay: '',
      toDisplay: '',
      fromText: '',
      toText: ''
    }
  }
  numberText = (event: any, prevText: string) => {
    const text_ = event.target.value.replace(/\s/g, '');
    const last_index = text_.length - 1;
    let next_text: string = prevText;
    if ('0' <= text_[last_index] && text_[last_index] <= '9' || !text_) {
      next_text = text_;
    }

    const l = next_text.length;
    if (l !== 0) {
      let str_: string[] = next_text.split("").reverse().join("").match(/.{1,3}/g)!
      console.log(str_);
      next_text = str_.join(" ").split("").reverse().join("")
    }
    console.log(next_text);
    let display = '';
    if (next_text) {
      display = 'none';
    }
    return [next_text, display]
  }
  fromCallback = (event: any) => {
    let [text, display] = this.numberText(event, this.state.fromText)
    this.setState({
      fromText: text,
      fromDisplay: display
    })
    this.props.filter_props.FilterPrice.priceFrom = Number(text.replace(/\s/g, ''));
    this.props.FilterCallback()
  }
  toCallback = (event: any) => {
    let [text, display] = this.numberText(event, this.state.toText)
    this.setState({
      toText: text,
      toDisplay: display
    })
    this.props.filter_props.FilterPrice.priceTo = Number(text.replace(/\s/g, ''));
    this.props.FilterCallback()
  }


  render() {
    return (
      <div className="Outer">
        <b>Цена</b>
        <div className="FilterPrice">
          <div className="mb-3 FilterPriceFromTo">
            {/* <label htmlFor="exampleFormControlInput1" className="form-label">Email address</label> */}
            <input type="text"
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="от"
              value={this.state.fromText}
              onChange={this.fromCallback} />
            <input type="text"
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="до"
              value={this.state.toText}
              onChange={this.toCallback} />
          </div>
        </div>
      </div>


    )
  }
}