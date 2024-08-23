import React, { Component } from 'react'
import './scss/Filter.scss'
import { RealtyObjectsRequest } from '../Types'
import lodash from 'lodash'

type Props = {
  filter_props: RealtyObjectsRequest
  FilterCallback: Function
}


type State = any;

export default class FilterArea extends Component<Props, State> {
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
    return next_text
  }
  areaFromCallback = (event: any) => {
    let text = this.numberText(event, this.state.areaFrom)
    this.setState({
      areaFrom: text
    })
    this.props.filter_props.FilterArea.areaFrom = Number(text.replace(/\s/g, ''));
    this.props.FilterCallback()
  }
  areaToCallback = (event: any) => {
    let text = this.numberText(event, this.state.areaTo)
    this.setState({
      areaTo: text
    })
    this.props.filter_props.FilterArea.areaTo = Number(text.replace(/\s/g, ''));
    this.props.FilterCallback()
  }

  siteFromCallback = (event: any) => {
    let text = this.numberText(event, this.state.siteFrom)
    this.setState({
      siteFrom: text
    })
    this.props.filter_props.FilterArea.siteFrom = Number(text.replace(/\s/g, ''));
    this.props.FilterCallback()
  }
  siteToCallback = (event: any) => {
    let text = this.numberText(event, this.state.siteTo)
    this.setState({
      siteTo: text
    })
    this.props.filter_props.FilterArea.areaTo = Number(text.replace(/\s/g, ''));
    this.props.FilterCallback()
  }


  render() {
    return (
      <div className="FilterArea">

        <div>
          <b>Площадь</b>
        </div>
        <b>Дома</b>
        <div className="mb-3 FilterPriceFromTo">
          {/* <label htmlFor="exampleFormControlInput1" className="form-label">Email address</label> */}
          <input type="text"
            className="form-control"
            placeholder="от"
            value={this.state.areaFrom}
            onChange={this.areaFromCallback} />
          <input type="text"
            className="form-control"
            placeholder="до"
            value={this.state.areaTo}
            onChange={this.areaToCallback} />
        </div>
        <b>Участка</b>
        <div className="mb-3 FilterPriceFromTo">
          {/* <label htmlFor="exampleFormControlInput1" className="form-label">Email address</label> */}
          <input type="text"
            className="form-control"
            placeholder="от"
            value={this.state.siteFrom}
            onChange={this.siteFromCallback} />
          <input type="text"
            className="form-control"
            placeholder="до"
            value={this.state.siteTo}
            onChange={this.siteToCallback} />
        </div>
      </div>

    )
  }
}