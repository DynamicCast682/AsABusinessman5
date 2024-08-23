import React, { Component } from 'react'
import './scss/Filter.scss'
import { RealtyObjectsRequest } from '../Types'

type Props = {
  callback: Function,
  filter_props: RealtyObjectsRequest
}

type State = any

export default class BuyRent extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
  }

  render() {
    return (
      <div className="buyrent">
        <div>
          <input checked={this.props.filter_props.BuyRent === 'buy'} className="form-check-input" type="radio" value="" name="buyrent" id="buy_radio" onChange={() => this.props.callback('buy')} />
          <label className="form-check-label" htmlFor="buy_radio">
            Купить
          </label>
        </div>
        <div>
          <input checked={this.props.filter_props.BuyRent === 'rent'} className="form-check-input" type="radio" value="" name="buyrent" id="rent_radio" onChange={() => this.props.callback('rent')} />
          <label className="form-check-label" htmlFor="rent_radio">
            Снять
          </label>
        </div>
      </div>
    )
  }
}