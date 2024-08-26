import React, { Component } from 'react'
import Recommendations from './Recommendations/Recommendations'
import ReviewsSection from './Reviews/ReviewsSection'
import Search from './Search/Search'

type Props = {}

type State = {}

export default class Main extends Component<Props, State> {
  state = {}

  render() {
    return (
      <>
      <ReviewsSection key={1}></ReviewsSection>
      <Recommendations key={2}></Recommendations>
      <Search key={3} main_page={true}></Search>
      </>
    )
  }
}