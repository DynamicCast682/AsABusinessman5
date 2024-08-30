import React, { Component } from 'react'
import { useParams } from 'react-router-dom'
import './scss/RealtyDetails.scss'
import DetailsASide from './DetailsASide'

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
    // window.scrollTo(0, 0);
    // fetch phone number
    fetch(`/api/contact_info`).then((res: any) => res.json()).then((data: any) => {
      console.log(data)
      this.setState({
        phone: data.phone,
        telegram: data.telegram,

      })
    })
    const DetailsElement = document.getElementById('header') as HTMLElement;
    DetailsElement.scrollIntoView({ behavior: 'smooth' });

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

        <div className="Details" id="Details">

          <div id="MainFrame" className="MainFrame" style={{ display: this.getLoading() ? 'none' : '' }}>
            <div className="MainNewTitle">{this.state.details.MainNewTitle}</div>
            <div className="Undergrounds">
              {this.state.details.UndergroundList.map((item: any, i: number) => {
                return (
                  <div key={i} className="Underground">
                    <div className="UndergroundIcon"
                      dangerouslySetInnerHTML={{ __html: item.svg }}></div>
                    <div className="UndergroundInfo">
                      <div className="UndergroundName">{item.name}</div>
                      <div className="UndergroundTime">{item.minutes}</div>
                    </div>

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
            <DetailsASide type="inline" parent_state={this.state} getLoading={this.getLoading} key={33}></DetailsASide>

            <h2 className='DetTitle' style={{ fontWeight: 700, fontSize: '1.7rem', marginTop: '40px' }}>{this.state.details.ObjectSummaryTitle}</h2>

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
          <DetailsASide type="aside" parent_state={this.state} getLoading={this.getLoading} key={22}></DetailsASide>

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

    let ImagesBarPosition = this.state.ImagesBarPosition;
    if (BlockPosition > midlePosition) {
      // -
      ImagesBarPosition = this.state.ImagesBarPosition - abs_diff
    } else {
      // +
      ImagesBarPosition = this.state.ImagesBarPosition + abs_diff
    }
    ImagesBarPosition = Math.min(0, Math.max(ImagesBarPosition, -(MaxImagesWidth - miniImagesWidth)));


    this.setState({
      NowImageIndex: i,
      NowImageLink: item.replace(/2\.jpg/g, "1.jpg"),
      MainImageLoading: this.state.NowImageIndex !== i,
      ImagesBarPosition: ImagesBarPosition,
    })
  }

}