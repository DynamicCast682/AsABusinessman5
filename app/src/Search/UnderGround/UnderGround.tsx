import React, { Component } from 'react'

type Props = any;

type State = {}

export default class UnderGround extends Component<Props, State> {
  state = {}
  // constructor() {
    
  // }

  render() {
    return (
      <div className="underground">
      <svg className="_93444fe79c--container--xt4AF _93444fe79c--display_inline-block--wFJ1O _93444fe79c--color_current_color--vhuGI" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 12.155v1.472h5.556v-1.472h-.89L5.557 9 8 12.155 10.444 9l.89 3.154h-.89v1.472H16v-1.472h-.889l-4-9.884L8 8.37l-3.111-6.1-4 9.884H0Z" fill="currentColor" style={{color: this.props.color}} data-darkreader-inline-fill=""></path></svg>
      </div>
    )
  }
}