import React, { Component } from 'react'

type Props = {
  parent_state: any,
  getLoading: any,
  type: string,
}
type State = any

export default class DetailsASide extends Component<Props, State> {
  getLoading: any;
  constructor(props: Props) {
    super(props)
    this.state = {
      display: true,
      phone: '',
      telegram: '',
    }
    this.getLoading = this.props.getLoading;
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
  widthDidUpdate = () => {
    if (this.props.type === 'aside') {
      if (window.innerWidth < 900) {
        this.setState({
          display: false
        })
      } else {
        this.setState({
          display: true
        })
      }
    } else {
      if (window.innerWidth < 900) {
        this.setState({
          display: true
        })
      } else {
        this.setState({
          display: false
        })
      }
    }

  }
  componentDidUpdate(prevProps: Readonly<Props>, prevState: Readonly<any>, snapshot?: any): void {


  }
  componentDidMount(): void {
    fetch(`/api/contact_info`).then((res: any) => res.json()).then((data: any) => {
      console.log(data)
      this.setState({
        phone: data.phone,
        telegram: data.telegram,

      })
    })
    this.widthDidUpdate();
    window.addEventListener('resize', this.widthDidUpdate);
  }
  componentWillUnmount(): void {
    window.removeEventListener('resize', this.widthDidUpdate);
  }

  render() {
    return (
      <div className="StickyASide" style={this.getLoading() ? { display: 'none' } : this.state.display ? (this.state.type !== 'aside' ? {paddingTop: '20px'} : {}) : { display: 'none' }}>
        <div className="ASideInfo">
          <div className="Price">
            {this.props.parent_state.details.PriceInfo}
          </div>
          <ul className="OfferFactItem">
            {this.props.parent_state.details.OfferFactItem.map((item: any, i: number) => {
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
          <a className="Write" href={this.props.parent_state.telegram}>
            <button type="button" className="btn btn-primary WriteButton">Написать</button>
          </a>

        </div>
      </div>
    )
  }
}