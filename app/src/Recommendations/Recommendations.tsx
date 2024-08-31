import React, { Component } from 'react';
import './scss/Recommendations.scss'
import { ArrowBack, ArrowForward } from 'react-ionicons'
import { Link } from 'react-router-dom';

type RecommendationsProps = {
  UndergroundIcon: string;
  UndergroundName: string;
  GeoTravelTime: string;
  Price: string;
  OtherInfo: string;
  Geo: string;
  RecommendationImages: string[];
  Link: string;
}[]

type Props = any
type State = {
  recommendations: RecommendationsProps;
  imageBlockWidth: number;
  rec_limit: number;
}

class Recommendations extends Component<Props, State> {
  constructor(props: any) {
    super(props)
    this.state = {
      recommendations: [],
      imageBlockWidth: 0,
      rec_limit: 9,
    }
  }
  // when dom is ready
  // component


  componentDidMount() {
    this.widthDidUpdate();
    window.addEventListener('resize', this.widthDidUpdate);
    fetch(`/api/recommendations`).then((res: any) => res.json()).then((data: any) => {
      console.log(data)
      this.setState({
        recommendations: data
      })
    })
  }
  componentWillUnmount(): void {
    window.removeEventListener('resize', this.widthDidUpdate);
  }
  widthDidUpdate = () => {
    if (window.innerWidth < 900) {
      this.setState({
        rec_limit: 4
      })
    } else if (window.innerWidth < 1200) {
      this.setState({
        rec_limit: 6
      })
    } else if (window.innerWidth < 1600) {
      this.setState({
        rec_limit: 5
      })

    } else {
      this.setState({
        rec_limit: 9
      })
    }
  }
  componentDidUpdate(prevProps: Readonly<any>, prevState: Readonly<State>, snapshot?: any): void {
    if (this.state.recommendations.length > 0 && this.state.imageBlockWidth === 0) {
      this.setImagesWidth();
    }


  }

  setImagesWidth = () => {
    const rec_width = document.querySelector('.Recommendation')?.clientWidth!;

    const image_blocks = document.querySelectorAll('.imageBlock');
    this.setState({
      imageBlockWidth: rec_width
    });
  }
  render() {
    return (
      <div className="RecommendationsPart defaultWidth">
        <div>Актуальные преложения</div>
        {/* <div className="RecommendationBG"></div> */}
        <div className="Recommendations">

          {this.state.recommendations.slice(0, 8).map((recommendation, index) => {
            return (
              <div key={index} className="Recommendation" style={{ display: index >= this.state.rec_limit ? 'none' : '' }}>
                <Link to={`../object/${recommendation.Link}`} ></Link>
                <div className="Recommendation__RecommendationImages">
                  
                  {/* <span className="before"><ArrowBack></ArrowBack></span>
                  <span className="after"><ArrowForward></ArrowForward></span> */}
                  <div className="Slider">
                    {recommendation.RecommendationImages.map((image, index) => {
                      return (
                        <div key={index} className="imageBlock" style={{ width: this.state.imageBlockWidth }}>

                          <img key={index} src={image} alt="Recommendation" />
                        </div>
                      )
                    })}
                  </div>

                </div>
                <div className="Info">
                  <div className="Recommendation__Price">
                    <span>{recommendation.Price}</span>
                  </div>
                  <div className="Recommendation__OtherInfo">
                    <span>{recommendation.OtherInfo}</span>
                  </div>
                  <div className="Underground">
                    <div className="UndergroundIcon"
                      dangerouslySetInnerHTML={{ __html: recommendation.UndergroundIcon }} ></div>
                    <div className="UndergroundInfo">
                      <div className="UndergroundName">
                        {recommendation.UndergroundName}
                      </div>
                      <div className="UndergroundGeoTravelTime">
                        {recommendation.GeoTravelTime} мин
                      </div>
                    </div>


                  </div>
                  <div className="UndergroundGeo">
                    {recommendation.Geo}

                  </div>

                </div>

              </div>
            )
          })}
        </div>
        <div className="Continue">
          <Link to="/search"><span>Посмотреть все</span></Link>
        </div>
      </div>

    )
  }
}

export default Recommendations;