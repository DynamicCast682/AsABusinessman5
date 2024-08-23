import React, { Component } from 'react'
import './scss/PriceEnter.scss'
type Props = {
  FilterCallback: Function
}

type State = {}

export default class PriceEnter extends Component<any, any> {
  constructor(props: any) {
    super(props)
    this.state = {
      display: '',
      text: ''
    }
    this.priceText = this.priceText.bind(this);
  }
  

  render() {
    return (
      <div className="price_enter">
        <input type="text" name="" id="price_enter" onChange={this.priceText} value={this.state.text}/>
        <span className='letter' style={{ display: this.state.display }}>{this.props.letter}</span>
        <span className="rub">₽</span>
      </div>
    )
  }
}