import React, { Component } from 'react'
import './Footer.scss'

type Props = {}

type State = any

export default class Footer extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      phone: '',
      email: '',
      buttonText: 'Напишите нам',
    }
  }
  getContactInfo = () => {
    fetch('/api/contact_info').then((response) => response.json()).then((data) => {
      this.setState({
        phone: data.phone,
        email: data.email,
        whatsapp: data.whatsapp,
        telegram: data.telegram,
      })
    }
    )
  }
  componentDidMount(): void {
    this.getContactInfo()
  }
  componentDidUpdate(prevProps: Readonly<Props>, prevState: Readonly<any>, snapshot?: any): void {
    if (this.state.phone === '' && this.state.email === '') {
      this.getContactInfo()
    }
  }

  render() {
    return (
      <div className="innerFooter">
        <div className="FooterTel">
          <div className="TelName FooterName">Телефон</div>
          <div className="TelValue">{this.state.phone}</div>
        </div>
        <div className="FooterEmail">
          <div className="EmailName FooterName">Email</div>
          <div className="EmailValue">{this.state.email}</div>

        </div>
        <div className="FooterMessengers">
          <div className="MessengersName FooterName">Мессенджеры</div>
          <div className="MessengersValue">
            <div className="MessengersValueItem">
              <a href={this.state.whatsapp}></a>
              <img src="/footer/whatsapp.png" alt="whatsapp" />
            </div>
            <div className="MessengersValueItem">
              <a href={this.state.telegram}></a>
              <img src="/footer/telegram.png" alt="telegram" />
            </div>
          </div>

        </div>
        <div className="FooterButton">
          <div className="Question FooterName">Остались вопросы или предложения?</div>
          <button onClick={() => this.setState({buttonText: this.state.phone})}>
            {this.state.buttonText}
          </button>

        </div>
      </div>
    )
  }
}