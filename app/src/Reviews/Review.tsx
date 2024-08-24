
import { useState } from 'react';
import './review.scss'
import React from 'react';
import { root_width } from '../all_vals';
import { block_width, gap } from './ReviewsSection';


export default class ReviewBlock extends React.Component<any, any> {
  move_interval_id: any
  constructor(props: any) {
    super(props);
    this.state = {
      component_style: {
        transform: `translateX(${this.props.startPos}px)`,
      },
      Xpos: this.props.startPos,
      inner_style: {},
      innerScale: '',
      innerTransition: '0.0s scale(1.0)'
    }

    this.move = this.move.bind(this);
    this.innerHover = this.innerHover.bind(this);
    this.innerUnHover = this.innerUnHover.bind(this);
    this.updateInnerStyle = this.updateInnerStyle.bind(this);
    // this.updateInnerStyle();

  }
  updateInnerStyle() {
    this.setState({
      inner_style: {
        transform: `${this.state.component_style.transform} ${this.state.innerScale}`,
        transition: this.state.innerTransition
      }
    })
  }

  move() {
    if (this.props.direction === -1) {
      if (this.state.Xpos < (-block_width - gap)) {
        this.setState({ Xpos: this.props.ready_size })
        this.setState({
          component_style: {
            transform: `translateX(${this.state.Xpos}px)`,
          },
        })

      } else {
        this.setState({
          component_style: {
            transform: `translateX(${this.state.Xpos}px)`,
          }
        })
        this.setState({ Xpos: this.state.Xpos + this.props.direction })
      }
    } else {
      if (this.state.Xpos > this.props.ready_size) {
        this.setState({ Xpos: -1 * block_width - gap })
        this.setState({
          component_style: {
            transform: `translateX(${this.state.Xpos}px)`,
          },
        })

      } else {
        this.setState({
          component_style: {
            transform: `translateX(${this.state.Xpos}px)`,
          }
        })
        this.setState({ Xpos: this.state.Xpos + this.props.direction })
      }
    }
    this.updateInnerStyle()

  }
  componentDidMount(): void {
    this.move_interval_id = setInterval(this.move, 50);
  }
  componentWillUnmount(): void {
    clearInterval(this.move_interval_id);
  }
  render() {

    return (
      <>
        <div className="reviews_block" style={this.state.component_style}>
          <div className="review_text">
            {this.props.FullNameText.Text}
          </div>
          <span className="review_fullname">
            {this.props.FullNameText.FullName}
          </span>
          <div className="review_white_hover">
            
          </div>
          <div className="review_hover_pannel">

          </div>
          <div className="inner_review_block" style={this.state.inner_style} onMouseEnter={this.innerHover} onMouseLeave={this.innerUnHover}>

          </div>
        </div>


      </>

    )
  }
  innerHover() {
    // scale(0.95)
    this.setState({
      // innerScale: 'scale(0.95)',
      innerTransition: '0.5s scale(0.95)'
    })
    this.updateInnerStyle()
  }
  innerUnHover() {
    this.setState({
      // innerScale: 'scale(1)',
      innerTransition: '0.0s scale(1.0)'
    })
    this.updateInnerStyle()
  }

}