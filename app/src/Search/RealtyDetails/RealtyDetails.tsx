import React, { Component } from 'react'
import { useParams } from 'react-router-dom'
import './scss/RealtyDetails.scss'

type Props = {
  KeyWay: string | undefined
}

type State = any

export default function (props: any) {
  const params = useParams();
  const KeyWay = params.KeyWay;
  return (
    <RealtyDetailsInner
      key={0}
      {...props}
      KeyWay={KeyWay}></RealtyDetailsInner>
  )
}

class RealtyDetailsInner extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      telegram: '#',
      phone: '+7 (999) 999-99-99',
      error: false,
      details: {
        PaginationThumbsComponent: [],
        ObjectFactoids: [],
        AddressContainer: [],
        OfferSummaryInfoLayout: [],
        OfferFactItem: [],
        UndergroundList: [],



      },
      Loading: true,
      ImagesBarPosition: 0,
      NowImageLink: '',
      NowImageIndex: 0,
      transformMiniImages: '',
    }
  }
  componentDidMount(): void {
    window.scrollTo(0, 0);
    // fetch phone number
    fetch(`/api/contact_info`).then((res: any) => res.json()).then((data: any) => {
      console.log(data)
      this.setState({
        phone: data.phone,
        telegram: data.telegram,

      })
    })

    this.getDetails();
  }

  getDetails = () => {
    fetch(`/realty_objs/realty_details/${this.props.KeyWay}`).then((res: any) => res.json()).then((data: any) => {
      console.log(data)
      if (data.error) {
        this.setState({
          error: true
        })
      } else {
        this.setState({
          details: data,
          NowImageLink: data.PaginationThumbsComponent[0] ? data.PaginationThumbsComponent[0].replace(/2\.jpg/g, "1.jpg") : '',
          MainImageLoading: false,
          Loading: false,
        })
      }

    })
  }
  getLoading = () => {
    // console.log(!this.state.details.MainNewTitle)
    // console.log(this.state.Loading)
    return this.state.Loading || !this.state.details.MainNewTitle;
  }
  render() {
    if (this.state.error) {
      return (
        <div>Error</div>
      )
    }
    return (
      <>
        <div className='PreCircle' style={{ display: this.getLoading() ? '' : 'none' }}>
          <div className="loading_circle loading"></div>
        </div>

        <div className="Details">

          <div className="MainFrame" style={{ display: this.getLoading() ? 'none' : '' }}>
            <div className="MainNewTitle">{this.state.details.MainNewTitle}</div>
            <div className="Undergrounds">
              {this.state.details.UndergroundList.map((item: any, i: number) => {
                return (
                  <div key={i} className="Underground">
                    <div className="UndergroundIcon"
                      dangerouslySetInnerHTML={{ __html: item.svg }}></div>
                    <div className="UndergroundName">{item.name}</div>
                    <div className="UndergroundTime">{item.minutes}</div>
                  </div>
                )
              })}
            </div>
            <div className="AddressContainer">{this.state.details.AddressContainer ? this.state.details.AddressContainer.join(', ') : ''}</div>
            <div className="OfferGallery">
              <div className="MainImage">
                <img src={this.state.NowImageLink}
                />
                <img src={this.state.NowImageLink}
                  style={this.state.MainImageLoading ? { opacity: '0' } : {}}
                  onLoad={() => this.setState({ MainImageLoading: false })}

                />
                <div className="loading_circle" style={this.state.MainImageLoading ? {} : { opacity: '0' }}>

                </div>
              </div>
              <div className="MiniImages">
                <div className="InfMiniImages" style={{ transform: `translateX(${this.state.ImagesBarPosition}px)` }}>
                  {this.state.details.PaginationThumbsComponent.map((item: string, i: number) => {
                    let className = this.state.NowImageIndex === i ? 'SelectedMiniImage' : '';
                    return (
                      <div
                        key={i}
                        className={className}
                        onClick={() => this.loadImage(item, i)}
                        onError={() => this.loadImage(item, i)}
                      >
                        <img src={item} loading='lazy' decoding='async' />
                      </div>
                    )
                  })}
                </div>

              </div>
            </div>

            <h2 style={{ fontWeight: 700, fontSize: '1.7rem', marginTop: '40px' }}>{this.state.details.ObjectSummaryTitle}</h2>

            <div className="ObjectFactoids">
              {this.state.details.ObjectFactoids.map((item: any, i: number) => {
                return (
                  <div key={i} className="ObjectFactoidsItem">
                    <div className="Image">
                      <img src={item.picture} />
                    </div>
                    <div className="NameValue">
                      <div className="Name">{item.name}</div>
                      <div className="Value">{item.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="Description">
              {this.state.details.Description}
            </div>
            <div className="OfferSummaryInfoLayout">
              {this.state.details.OfferSummaryInfoLayout.map((item: any, i: number) => {
                return (
                  <div key={i} className="OfferSummaryInfoGroup">
                    <h2 className="Title">{item.title}</h2>
                    {item.containers.map((item1: any, i: number) => {
                      return (
                        <div key={i} className="Item">
                          <div className="Key">{item1.key}</div>
                          <div className="Value">{item1.value}</div>
                        </div>
                      )
                    })}
                  </div>
                )
              })}
            </div>



          </div>
          <div className="StickyASide" style={{ display: this.getLoading() ? 'none' : '' }}>
            <div className="ASideInfo">
              <div className="Price">
                {this.state.details.PriceInfo}
              </div>
              <ul className="OfferFactItem">
                {this.state.details.OfferFactItem.map((item: any, i: number) => {
                  return (
                    <li key={i}>
                      <div className="key">{item.key}</div>
                      <div className="value">{item.value}</div>
                    </li>
                  )
                })}
              </ul>
              <div className="Call">
                <button onClick={this.showPhone} type="button" className="btn btn-primary CallButton">Показать телефон</button>
                <div className="copyedMessage">Скопированно</div>
              </div>
              <a className="Write" href={this.state.telegram}>
                <button type="button" className="btn btn-primary WriteButton">Написать</button>
              </a>

            </div>
          </div>
        </div>
      </>


    )
  }
  loadImage = (item: any, i: number) => {
    const miniImagesWidth = document.querySelector('.MiniImages')?.clientWidth || 0;
    const miniImages = document.querySelectorAll('.MiniImages img') || [];
    const miniImagesLength = miniImages.length;
    const miniImagesGap = 10;
    const midlePosition = (-this.state.ImagesBarPosition - this.state.ImagesBarPosition + miniImagesWidth) / 2;
    const BlockWidth = 64;
    const BlockPosition = i * (BlockWidth + miniImagesGap);
    const MaxImagesWidth = miniImagesLength * BlockWidth + (miniImagesLength - 1) * miniImagesGap;
    const abs_diff = Math.abs(BlockPosition - midlePosition);
    // console.log(abs_diff)
    // console.log(this.state.ImagesBarPosition)
    let ImagesBarPosition = this.state.ImagesBarPosition;
    if (BlockPosition > midlePosition) {
      // -
      ImagesBarPosition = this.state.ImagesBarPosition - abs_diff
    } else {
      // +
      ImagesBarPosition = this.state.ImagesBarPosition + abs_diff
    }
    // MaxImagesWidth - miniImagesWidth
    console.log(ImagesBarPosition)
    ImagesBarPosition = Math.min(0, Math.max(ImagesBarPosition, -(MaxImagesWidth - miniImagesWidth)));
    console.log(ImagesBarPosition)

    this.setState({
      NowImageIndex: i,
      NowImageLink: item.replace(/2\.jpg/g, "1.jpg"),
      MainImageLoading: this.state.NowImageIndex !== i,
      ImagesBarPosition: ImagesBarPosition,
    })
  }
  showPhone = (event: any) => {
    // Need change text to phone number
    event.target.innerText = this.state.phone;
    // Expand height of button to 2x
    event.target.style.height = '60px';
    // change background color to transparent
    // phone color black
    event.target.style.backgroundColor = 'transparent';
    event.target.style.color = 'black';
    // add purple border
    event.target.style.border = '2px solid purple';
    // copy to clipboard
    navigator.clipboard.writeText(this.state.phone);

    // className="copyedMessage" show and after 2 seconds hide with perfect animation
    const copyedMessage = document.querySelector('.copyedMessage') as HTMLElement;
    copyedMessage.style.opacity = '1';
    setTimeout(() => {
      copyedMessage.style.opacity = '0';
    }, 1000)



  }
}