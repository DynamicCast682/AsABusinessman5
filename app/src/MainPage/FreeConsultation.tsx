import { Component } from 'react'
import './scss/FreeConsultation.scss'
import { Close } from 'react-ionicons'

type Props = any

type State = any
const defaultStyle = { height: '0px', padding: '0px', borderBottom: 'none' }

export default class FreeConsultation extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      fixedStyle: defaultStyle
    }
  }
  componentDidMount(): void {
    setTimeout(() => {
      this.setState({
        fixedStyle: {height: '200px' }
      })
      setTimeout(() => {
        this.setState({
          fixedStyle: { height: 'auto'}
        })
      }, 1000)
    }, 5000)
  }


  Exit = () => {
    this.setState({
      fixedStyle: defaultStyle
    })
  }
  Submit = () => {
    let name = document.getElementById('FreeName') as HTMLInputElement
    let tel = document.getElementById('FreeTel') as HTMLInputElement
    this.Exit();
    fetch('/api/free_consultation', {
      method: 'POST',
      body: JSON.stringify({
        name: name.value,
        tel: tel.value
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    })
    
  }

  render() {
    return (
      <div className="FreeConsultation" style={this.state.fixedStyle}>
        <div className="exit" onClick={this.Exit}><Close /></div>
        <div className="FreeInner">
          <div className="Title">
            <div className="BeforeLine"></div>
            <span className='FreeMain'>Оставьте заявку и получите бесплатную консультацию</span>
          </div>
          <div className="Buttons">
            <div className="NameTel">
              <div className="Name">
                <label htmlFor="FreeName">Имя</label>
                <input type="text" className="form-control" id="FreeName" placeholder="Ваше имя"></input>
              </div>
              <div className="Tel">
                <label htmlFor="FreeTel">Телефон</label>
                <input type="tel" className="form-control" id="FreeTel" placeholder="+7 (999) 999 99 99"></input>
              </div>
            </div>
            <div className="Warning">
              Отправляя заявку вы соглашаетесь с политикой обработки персональных данных
            </div>
            <div className="SubmitButton">
              <button type="button" className="btn btn-primary" onClick={this.Submit}>Отправить</button>
            </div>
          </div>
        </div>

      </div>
    )
  }
}