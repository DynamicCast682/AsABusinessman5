import React, { Component } from 'react'
import Recommendations from '../Recommendations/Recommendations'
import ReviewsSection from '../Reviews/ReviewsSection'
import Search from '../Search/Search'
import Advantages from './Advantages'
import Services from './Services'
import FreeConsultation from './FreeConsultation'
import Footer from '../Footer'
import MainImage from './MainImage'

type Props = {}

type State = {}

export default class Main extends Component<Props, State> {
  state = {}
  componentDidMount(): void {
    fetch('api/visit/main')
    window.scrollTo(0, 0)
  }

  render() {
    return (
      <>
      <FreeConsultation key={-2}></FreeConsultation>
      <MainImage key={-3}></MainImage>
      <Advantages key={0}></Advantages>
      
      <ReviewsSection key={1}></ReviewsSection>
      <Services key={-1}></Services>
      
      <Recommendations key={2}></Recommendations>
      <Search key={3} main_page={true}></Search>
      {/* <Footer key={4}></Footer> */}
      </>
    )
  }
}