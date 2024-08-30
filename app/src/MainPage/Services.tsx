import React, { Component } from 'react'
import './scss/Services.scss'

type Props = {}

type State = {}

const Data = [
  ['85dea3358a667e7638bb 1', 'Юридическая проверка недвижимости', 'Соберем сведения об объекте и собственниках из разных источников, оценим риски для покупателя недвижимости и подготовим сводный отчёт с рекомендациями, как обезопасить сделку.'],
  ['business-people-shaking-hands-together 1', 'Продажа недвижимости', 'Старт продажи происходит не только из проверки и подготовки документов, но и с доведения вашего предложения в презентабельный вид. Фотосъёмка, отличное описание, лучшие каналы продаж и переговоры — залог быстрой безопасной продажи вашего объекта.'],
  ['real-estate-agent-work-showing-house-doing-business 1', 'Покупка недвижимости', 'Поможем купить квартиру с полным сопровождением и безопасным способом расчета. Предоставим полный спектр риэлторских услуг, учитывая высокий уровень безопасности. Защищаем интересы Наших клиентов и гарантируем успешное завершение сделки.'],
  ['woman-s-hand-showing-keys-from-new-apartment 1', 'Аренда квартир', 'Для собственника стоимость наших услуг– 0 рублей. Оценим квартиру, разместим рекламу и найдем нанимателя. Проведем показы и переговоры, составим договоры и акты приема-передачи. Организуем взаиморасчеты.'],
]

export default class Services extends Component<Props, State> {
  state = {}

  render() {
    return (
      <div className="Services defaultWidth">
        <h2>Услуги</h2>
        <div className="GridBLock">
          {Data.map((item: string[], index: number) => {
            return (
              <div className="Service">
                <img src={`/Services/${item[0]}.png`} />
                <div className="ServiceInfo">
                  <div className="MainText">
                    <div className="stick"></div>
                    <div className="Value">{item[1]}</div>
                  </div>
                  <div className="OtherText">
                    {item[2]}
                  </div>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    )
  }
}