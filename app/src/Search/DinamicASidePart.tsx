import React, { Component } from 'react'
import SlideChoose from './SlideChoose'
import { v4 as uuidv4 } from 'uuid'
import FilterPrice from './FilterBlocks/FilterPrice';
import { RealtyObjectsRequest } from './Types';
import FilterArea from './FilterBlocks/FilterArea';
import FilterRoomsCount from './FilterBlocks/FilterRoomsCount';


type Props = {
  filter_props: RealtyObjectsRequest
  FilterCallback: Function
}

type State = {}

export default class DinamicASidePart extends Component<Props, State> {
  FilterState = [

  ]
  constructor(props: Props) {
    super(props)

  }
  render(): React.ReactNode {
    switch(this.props.filter_props.UlChoose) {
      case 0:
        return (
          <>
            <FilterRoomsCount key={1} filter_props={this.props.filter_props} FilterCallback={this.props.FilterCallback}></FilterRoomsCount>
            <FilterPrice key={2} filter_props={this.props.filter_props} FilterCallback={this.props.FilterCallback}></FilterPrice>
          </>
        )
      case 1:
        return (
          <>
            <FilterPrice key={3} filter_props={this.props.filter_props} FilterCallback={this.props.FilterCallback}></FilterPrice>
          </>
        )
      case 2:
        return (
          <>
            <FilterPrice key={4} filter_props={this.props.filter_props} FilterCallback={this.props.FilterCallback}></FilterPrice>
            <FilterArea key={5} filter_props={this.props.filter_props} FilterCallback={this.props.FilterCallback}></FilterArea>
          </>
        )
      case 3:
        return (
          <>
            <FilterPrice key={6} filter_props={this.props.filter_props} FilterCallback={this.props.FilterCallback}></FilterPrice>
            <FilterArea key={7} filter_props={this.props.filter_props} FilterCallback={this.props.FilterCallback}></FilterArea>
          </>
        )
    }
    return (<></>)
  }
}