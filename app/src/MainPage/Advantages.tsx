import React, { Component } from 'react'
import './scss/Advantages.scss'

type Props = {}

type State = {}

const AdvInfoList = [
  ['connected-user_8720721 1', 'Я всегда на связи с предоставлением полной информации о ходе работы'],
  ['ethics_8629606 1', 'Полное юридическое сопровождение сделки'],
  ['save-money_8350900 1', 'Продажа вашей недвижимости по максимальной цене'],
  ['easy_5578751 1', 'Заключение сделок любой сложности'],
  ['human_11952391 1', 'Ценю и помню каждого клиента'],
  ['percentage_2039197 1', 'Со мной выгодно. Минимальная комиссия за услугу'],
]

export default class Advantages extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {}
  }

  render() {
    return (
      <div className="Advantages defaultWidth">
        <div className="InnerAdvantages">
          <h2>Преимущества</h2>
          <div className="GridInfoBlock">
            {AdvInfoList.map((item: any, index: number) => {
              return (
                <div  key={index} className="AdvInfo">
                  <div className="InnerAdvInfo">
                    <img src={`/adv/${item[0]}.png`} />
                    <div className="text">
                      {item[1]}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }
}