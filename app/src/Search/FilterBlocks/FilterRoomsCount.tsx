import React, { Component } from 'react'
import './scss/Filter.scss'
import { RealtyObjectsRequest } from '../Types'
import { v4 } from 'uuid'


type Props = {
  filter_props: RealtyObjectsRequest
  FilterCallback: Function
}

type State = any

export default class FilterRoomsCount extends Component<Props, State> {
  uuid1 = v4();
  uuid2 = v4();
  constructor(props: Props) {
    super(props)
    this.state = {
      click: [{}, {}, {}, {}, {}, {}]
    }

  }
  componentDidMount(): void {
    this.updateClick(1)
    this.updateClick(2)
    this.updateClick(3)
    this.updateClick(4)
    this.updateClick(5)
    this.updateClick(6)
  }

  render() {
    return (
      <div className="FilterRoomsCount">
        <div>
          <b>Комнатность</b>
        </div>

        <div className="buttons">
          <button style={this.state.click[1 - 1]} onClick={(event) => this.buttonClick(event, 1)} type="button" className="btn btn-light">1</button>
          <button style={this.state.click[2 - 1]} onClick={(event) => this.buttonClick(event, 2)} type="button" className="btn btn-light">2</button>
          <button style={this.state.click[3 - 1]} onClick={(event) => this.buttonClick(event, 3)} type="button" className="btn btn-light">3</button>
          <button style={this.state.click[4 - 1]} onClick={(event) => this.buttonClick(event, 4)} type="button" className="btn btn-light">4</button>
          <button style={this.state.click[5 - 1]} onClick={(event) => this.buttonClick(event, 5)} type="button" className="btn btn-light">5</button>
          <button style={this.state.click[6 - 1]} onClick={(event) => this.buttonClick(event, 6)} type="button" className="btn btn-light six"><span>6+</span></button>
        </div>
        <ul>
          <li>
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              checked={this.props.filter_props.FilterRoomsCount.atelier}
              id={this.uuid1}
              onChange={() => {
                this.props.filter_props.FilterRoomsCount.atelier = !this.props.filter_props.FilterRoomsCount.atelier;
                this.props.FilterCallback({});
              }} />
            <label className="form-check-label" htmlFor={this.uuid1} style={{ userSelect: 'none' }}>
              Студия
            </label>
          </li>
          <li>
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              checked={this.props.filter_props.FilterRoomsCount.free_layout}
              id={this.uuid2}
              onChange={() => {
                this.props.filter_props.FilterRoomsCount.free_layout = !this.props.filter_props.FilterRoomsCount.free_layout;
                this.props.FilterCallback({});
              }} />
            <label className="form-check-label" htmlFor={this.uuid2} style={{ userSelect: 'none' }}>
              Свободная планировка
            </label>
          </li>
        </ul>


      </div>
    )
  }
  updateClick = (arg0: number) => {
    if (this.props.filter_props.FilterRoomsCount.boolean_numbers_list[arg0 - 1]) {
      this.state.click[arg0 - 1] = { backgroundColor: 'rgba(0, 0, 0, 0.2)' }
    } else {
      this.state.click[arg0 - 1] = {}
    }
    this.setState({})
    this.props.FilterCallback({})
  }
  buttonClick = (event: any, arg0: number) => {
    this.props.filter_props.FilterRoomsCount.boolean_numbers_list[arg0 - 1] = !this.props.filter_props.FilterRoomsCount.boolean_numbers_list[arg0 - 1]
    this.updateClick(arg0)
  }
}