import React, { ChangeEvent, Component } from 'react'
import { RealtyObjectsRequest } from '../Types'

type Props = {
  filter_props: RealtyObjectsRequest
  FilterCallback: Function
}

type State = {}

export default class FilterGeo extends Component<Props, State> {
  state = {}

  render() {
    const p = this.props.filter_props.FilterGeo.query == null ? '' : this.props.filter_props.FilterGeo.query;
    return (
      <div className="mb-3 FilterGeo">
        <input type="text"
          className="form-control"
          placeholder="Город, адрес, метро, район, ж/д, шоссе или ЖК"
          value={p}
          onChange={(event: ChangeEvent | any) => {
            this.props.filter_props.FilterGeo.query = event.target.value
            // this.props.FilterCallback({}) 
          }} />
      </div>
    )
  }
}