import React, { Component, ReactElement } from 'react'
import { v4 as uuidv4 } from 'uuid'
import './scss/Filter.scss'
import { RealtyObjectsRequest } from '../Types'

type Props = {
  callback: Function,
  filter_props: RealtyObjectsRequest,
  SettingsActivate: Function
}

type State = any

export default class FilterOfferType extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.createLiObjects = this.createLiObjects.bind(this);
    this.state = {
      mass: [
        ['Квартира в новостройке',
          'Квартира во вторичке'],
        ['Комната'],
        ['Дом, дача', 'Часть дома', 'Таунхаус', 'Участок'],
        ['Гараж']
      ],
      li_object: []
    }
  }
  componentDidMount(): void {
    this.setState({li_object: this.createLiObjects()})
  }
  hadleClick = () => {
    const element: HTMLElement = document.querySelector(".FilterOfferType input")!;
    element.click();
    
  }
  createLiObjects = (New: boolean = true) => {
    let li_object: any[][] = [];
    if (!New){
      li_object = this.state.li_object
    }
    
    for (let i = 0; i < this.state.mass.length; ++i) {
      if (New){
        li_object.push([]);
      }
      
      for (let j = 0; j < this.state.mass[i].length; ++j) {
        let uuid = '';
        let checked = i === this.props.filter_props.UlChoose && this.props.filter_props.LiChoose.indexOf(j) !== -1;
        if (New) {
          uuid = uuidv4()
        } else {
          uuid = this.state.li_object[i][j].uuid
          checked = this.state.li_object[i][j].checked

        }
        const value = this.state.mass[i][j];
        if (New) {
          li_object[i].push({
            value: value,
            uuid: uuid,
            checked: checked
          })
        }
        
        const html_element: ReactElement = (
          <li key={uuid} onClick={() => this.callbackCast(i, j)}>
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              checked={li_object[i][j].checked}
              id={uuid}
              onChange={() => null}
               />
            <label className="form-check-label" htmlFor={uuid} style={{userSelect: 'none'}}>
              {value}
            </label>
          </li>
        )
        li_object[i][j].html_element = html_element;
        
      }
    }
    return li_object
  }
  updateLiObjects = () => {
    this.setState({
      li_object: this.createLiObjects(false)
    })
  }
  countWorkingElements(inner: any) {
    let count = 0;
    for (let i = 0; i < inner.length; ++i) {
      count += inner.checked
    }
    return count
  }
  selectWorkinElements = (inner: any) => {
    let li_mass = []
    for (let i = 0; i < inner.length; ++i) {
      if (inner[i].checked) {
        li_mass.push(i);
      }
    }
    return li_mass
  }
  
  callbackCast = (x: number, y: number) => {
    
    const li_copy = this.state.li_object;
    for (let i = 0; i < li_copy.length; ++i) {
      for (let j = 0; j < li_copy[i].length; ++j) {
        if (i !== x) {
          li_copy[i][j].checked = false;
        }
        if (i === x && j === y) {
          li_copy[i][j].checked = !li_copy[i][j].checked;
          if (this.countWorkingElements(li_copy[i]) === 0) {
            li_copy[i][j].checked = !li_copy[i][j].checked;
          }
        }


      }
    }
    this.setState({
      li_object: li_copy
    })
    this.createLiObjects(false);
    this.props.callback(x, this.selectWorkinElements(li_copy[x]))
  }
  render() {
    return (
      <div className="FilterOfferType">
        {this.state.li_object.map((item: any, index: number) => {
          return (
            <ul key={index}>
              {item.map((item2: any) => item2.html_element)}
            </ul>
          )
        })}
      </div>
    )
  }
}