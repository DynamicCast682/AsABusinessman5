import React, { Component } from 'react'
import { Call, Time } from 'react-ionicons'
import { scroller, Link as ScrollLink } from 'react-scroll';
import './header.scss'
import { useLocation } from 'react-router-dom';

type Props = any

type State = any;

export default function Header(props: Props) {
  const location = null;
  return (
    <InnerHeader
      key={1}
      location={location}
      {...props} />
  )
}
class InnerHeader extends Component<Props, State> {
  navs: string[][];
  navigator: any;
  last_pathname: string;
  constructor(props: Props) {
    super(props)
    this.navs = [
      ['MainImage', 'Главная'],
      ['Advantages', 'Преимущества'],
      ['Search', 'База объектов'],
      ['Services', 'Услуги'],
      ['Reviews', 'Отзывы'],
    ]
    this.state = {
      phone: '',
      work_time: '',
      buttonText: 'Обратный звонок'
    }
    this.navigator = <></>,
    this.last_pathname = ''
  }

  updateHeader = () => {
    if (window.location.pathname !== this.state.last_pathname) {
      this.setState({
        last_pathname: window.location.pathname
      })
      if (window.location.pathname === '/') {
        this.setState({
          navigator: (
            <>
              <ScrollLink key={331} spy={true} smooth={true} to="MainImage">Главная</ScrollLink>
              <ScrollLink key={332} spy={true} smooth={true} to="Advantages">Преимущества</ScrollLink>
              <ScrollLink key={333} spy={true} smooth={true} to="Search">База объектов</ScrollLink>
              <ScrollLink key={334} spy={true} smooth={true} to="Services">Услуги</ScrollLink>
              <ScrollLink key={335} spy={true} smooth={true} to="Reviews">Отзывы</ScrollLink>
            </>
          )
        })
      } else {
        this.setState({
          navigator: (
            <>
              {this.navs.map((item: string[], index: number) => {
                return (
                  <a key={index} href={`/`} onClick={() => {
                    setTimeout(() => {
                      scroller.scrollTo(item[0], {
                        duration: 800,
                        delay: 0,
                        smooth: 'easeInOutQuart',
                      });
                    }, 1000)
                  }}>{item[1]}</a>
                )
              })}

            </>
          )
        })
      }
    }
  }
  componentDidMount(): void {
    
    setInterval(() => {
      this.updateHeader()
    }, 100)

    console.log('Header mounted')
    this.getContactInfo();
    // this.setState({
    //   main_page: document.querySelector('.Advantages') ? true : false
    // })

  }
  componentWillUnmount(): void {
    
  
  }
  

  getContactInfo = () => {
    fetch('/api/contact_info').then((response) => response.json()).then((data) => {
      this.setState({
        phone: data.phone,
        work_time: data.work_time,
      })
    })
  }
  render() {
    // console.log(window.location.href) 
    // const regex = /http:\/\/.*:\d+\//;
    // const regex2 = /http:\/\/.*:\d+/;
    // const cond = regex.test(window.location.href) || regex2.test(window.location.href);
    // regex.
    // // console.log(); // true
    // console.log(regex.test(window.location.href)); 
    // console.log(regex2.test(window.location.href));
    console.log(window.location.href)

    // console.log(location.pathname);

    return (
      <>
        <div className="logo">
          {/* <Link to="/search"/> */}
          <a href="/"></a>
          <img src='/logo.png' />
          <img />
        </div>
        <div className="info1">
          <span>Частный агент по недвижимости в Москве и Московской области</span>
        </div>
        <div className="navigator">
          {this.state.navigator}
        </div>
        <div className="CallTime">
          <div className="Call CallTimeInner">
            <div><Call /></div>

            <a href={`tel:${this.state.phone}`} className="text">{this.state.phone}</a>

          </div>
          <div className="Time CallTimeInner">
            <div><Time /></div>
            <span className="text">{this.state.work_time}</span>

          </div>
        </div>
        <div className="CallBack">
          <button onClick={() => this.setState({ buttonText: this.state.phone })} type="button" className="CallBackButton btn btn-danger">
            {this.state.buttonText}
          </button>
        </div>
      </>
    )
  }
}