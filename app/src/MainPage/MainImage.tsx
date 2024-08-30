import { Component } from 'react'
import './scss/MainImage.scss'
import { Call } from 'react-ionicons'
// import imgUrl from './img.svg'


type Props = {}

type State = any

export default class MainImage extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      text: 'Приведу покупателя на ваш объект за 10 дней',
      phone: ''
    }
  }
  componentDidMount(): void {
    console.log('MainImage ',document.querySelector('.MainImage > img'));
    // (document.querySelector('.MainImage > img') as HTMLImageElement).src = MainImageSrc;
    fetch('api/contact_info').then(Response => Response.json()).then((data) => {
      this.setState({
        phone: data.phone,
      })
    })

    
    
  }

  copyAndShow = () => {
    navigator.clipboard.writeText(this.state.text)
    this.setState({
      text: this.state.phone,
    })
  }

  render() {
    return (
      <>
      <div className="MainImage defaultWidth" id="MainImage">
        <img src="/moscow-city.png"/>
        <div className="info">
          <div className="MainName">CRYSTAL REALTY</div>
          <div className="UnderInfo">Ваш Надежный помощник в сфере недвижимости</div>
          <div className="line"></div>
          <div className="CallButton">
            
          </div>
          <button type="button" className="InfoButton btn btn-danger" onClick={this.copyAndShow}>
            <span>{this.state.text}</span>
            <Call color="white"/>
          </button>
        </div>
      </div>
      </>
    )
  }
}