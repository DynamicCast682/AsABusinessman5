import React, { Component } from 'react'
import { RealtyObject, RealtyObjectsResponse } from './Types'
import './scss/Realty.scss'
import UnderGround from './UnderGround/UnderGround'
import { Link } from 'react-router-dom'

type Props = {
  object_props: RealtyObject,
  onLoad: boolean
}

type State = {}

export default class RealtyBlock extends Component<Props, State> {
  state = {}

  render() {
    return (
      <div className="RealtyObject" style={this.props.onLoad ? { opacity: 0 } : { opacity: 1 }}>
        <div className="images">
          <div className="MainImage">
            <img decoding="async" loading="lazy" src={this.props.object_props.Gallery[0]} />
          </div>
          <div className="ThreeImages">
            <img src={this.props.object_props.Gallery[1]} />
            <img src={this.props.object_props.Gallery[2]} />
            {/* <img src={this.props.object_props.Gallery[3]} /> */}
          </div>
        </div>
        <div className="infoBlock">
          <span className="MainNewTitle">{this.props.object_props.OfferTitle}</span>

          <span className="UndergroundInfo">

            <UnderGround key={1} color={this.props.object_props.UndergroundIconWrapper}></UnderGround>
            <span>{this.props.object_props.SpecialGeo}</span>

          </span>
          <div className="MainPrice">{this.props.object_props.MainPrice}</div>
          <div className="PriceInfo">{this.props.object_props.PriceInfo}</div>
          <div className="Description">
            <span>{this.props.object_props.Description}</span>
          </div>
        </div>
        <Link to={`/object/${this.props.object_props.KeyWay}`} onChange={() => window.scroll(0, 0)} ></Link>
      </div>

    )
  }
}