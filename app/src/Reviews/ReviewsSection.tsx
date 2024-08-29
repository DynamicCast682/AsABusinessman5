import './ReviewsSection.scss'
import useWindowSize from '../CustomHooks/WindowSize'
import React, { useState, useEffect, useRef, useMemo, useLayoutEffect } from 'react';
import ReviewBlock from './Review';
import ReactDOM from 'react-dom';
import queryString from 'query-string';
import { root_width } from '../all_vals';



export let gap = 20;
export let block_width = 450;
export let block_height = 225;
export interface FNT { FullName: string, Text: string }

export default class ReviewsSection extends React.Component<any, {
  width: number,
  height: number,
  blocks_mass: FNT[],
  
}> {
  blocks_count: number;
  max_reviews_size: number;
  ready_size: number;
  posMasspos: number[];
  posMassneg: number[];
  selection_width: number;
  blocks2download: number;
  constructor(props: any) {
    super(props)
    this.state = {
      width: 0,
      height: 0,
      blocks_mass: [],
    }
    this.selection_width = root_width;
    this.blocks_count = 5;
    this.blocks2download = this.blocks_count * 2;
    this.max_reviews_size = (this.blocks_count - 1) * gap + this.blocks_count * block_width
    this.ready_size = this.max_reviews_size - block_width;


    this.loadReviews = this.loadReviews.bind(this);
    this.updateWindowDimensions = this.updateWindowDimensions.bind(this);
    this.posMassPosCount = this.posMassPosCount.bind(this);
    this.posMassNegCount = this.posMassNegCount.bind(this);
    this.readyToPresent = this.readyToPresent.bind(this);

    this.posMasspos = this.posMassPosCount();
    this.posMassneg = this.posMassNegCount();
    // this.loadReviews();
  }
  posMassPosCount() {
    let posMass = [];
    const start = this.blocks_count - 1;
    for (let i = start; i > -1; --i) {
      posMass.push(this.selection_width - block_width * (start - i + 1) - gap * (start - i));
    }
    posMass.reverse();
    return posMass;
  }
  posMassNegCount() {
    let posMass = [];
    for (let i = 0; i < this.blocks_count; ++i) {
      posMass.push(block_width * i + gap * i);
    }
    // posMass.reverse();
    return posMass;
  }

  loadReviews() {
    // const string_field = queryString.stringify({
    //   count: 20
    // })
    fetch(`/api/reviews/${this.blocks2download}`).then((response) => {
      return response.json()
    }).then((data: FNT[]) => {

      this.setState({ blocks_mass: data });
  
    })
  }


  componentDidMount() {
    this.loadReviews();
    this.updateWindowDimensions();
    window.addEventListener('resize', this.updateWindowDimensions);

  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.updateWindowDimensions);
  }

  updateWindowDimensions() {
    this.setState({ width: window.innerWidth, height: window.innerHeight });
  }

  readyToPresent(direction: number) {
    let mass = [];
    let posMass = direction === 1 ? this.posMasspos : this.posMassneg;
    const l = this.state.blocks_mass!.length;
    const from_ = direction === 1 ? 0 : l / 2;
    const to_ = direction === 1 ? l / 2 : l;
    for (let i = from_; i < to_; ++i) {
      let relative_i = i - from_;
      const key = i.toString() + direction.toString();
      mass.push(<ReviewBlock key={key} direction={direction} startPos={posMass[relative_i]} selection_width={this.selection_width} FullNameText={this.state.blocks_mass[i]} ready_size={this.ready_size}></ReviewBlock>);
    }
    if (direction === -1) {
      console.log(mass)
    }
    
    return mass;
  }

  render(): React.ReactNode {
    return (
      <>
      <div className="reviews_h2">
        <h2>Отзывы</h2>
      </div>
      <div className='ReviewsSection' id="Reviews">
        <div className="toRight" style={{ width: '100%' }}>
          {this.readyToPresent(1).map((item) => item)}
        </div>
        <div className="toLeft" style={{ width: '100%', marginTop: `${block_height + 10}px`,}}>
          {this.readyToPresent(-1).map((item) => item)}
        </div>
      </div>
      </>
      
    )
  }
}