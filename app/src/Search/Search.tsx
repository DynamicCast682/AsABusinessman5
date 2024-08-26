import React from "react";
import './scss/Search.scss';
import { RealtyObjectsRequest, RealtyObjectsResponse } from "./Types";
import BuyRent from "./FilterBlocks/BuyRent";
import FilterOfferType from "./FilterBlocks/FilterOfferType";
import { isEqual } from 'lodash'
import DinamicASidePart from "./DinamicASidePart";
import FilterGeo from "./FilterBlocks/FilterGeo";
import RealtyBlock from "./RealtyBlock";
import Cookie from 'js-cookie'
import { Link, useSearchParams } from "react-router-dom";

type State = {
  filter_props: RealtyObjectsRequest,
  realty_objects: RealtyObjectsResponse,
  onLoad: boolean,
  pageList: number[],
  showChangePager: boolean,
  ASideWodth: number // Add the missing property
};
type Props = any;

export default function (props: Props) {
  const searchTuple = useSearchParams();
  let page: any = searchTuple[0].get('page');
  page = page ? page : 1;

  return (
    <>
      <SearchInner
        key={-1}
        {...props}
        page={page}
      />
    </>

  )
}

class SearchInner extends React.Component<Props, State> {
  last_filter_props: string;
  main_page: boolean;
  constructor(props: any) {
    super(props);
    this.main_page = props.main_page ? props.main_page : false;
    this.state = {
      pageList: this.transformPageList(1),
      ASideWodth: -1,
      onLoad: false,
      showChangePager: false,
      filter_props: {
        BuyRent: 'buy',
        FilterRoomsCount: {
          boolean_numbers_list: [true, true, false, false, false, false],
          atelier: false,
          free_layout: false
        },
        FilterPrice: {
          priceFrom: null,
          priceTo: null
        },
        FilterArea: {
          areaFrom: null,
          areaTo: null,
          siteFrom: null,
          siteTo: null
        },
        FilterGeo: {
          query: ''
        },
        Page: Number(this.props.page),
        Sort: null,
        UlChoose: 0,
        LiChoose: [0, 1],
      },
      realty_objects: []
    }
    this.last_filter_props = '';
    this.setBuyRent = this.setBuyRent.bind(this);
    this.setFilterOfferType = this.setFilterOfferType.bind(this);

  }
  transformPageList = (num: number) => {
    let num_list = [];
    switch (num) {
      case 1:
      case 2:
      case 3:
      case 4:
        num_list = [1, 2, 3, 4, 5, 6, 7]
        break
      default:
        num_list = [num - 3, num - 2, num - 1, num, num + 1, num + 2, num + 3]

    }
    return num_list
  }

  setBuyRent(item: any) {
    this.state.filter_props.BuyRent = item;
    this.setState({})
  }
  setFilterOfferType(ul: number, li: number[]) {
    this.state.filter_props.UlChoose = ul;
    this.state.filter_props.LiChoose = li;
    this.setState({})
  }
  componentDidMount(): void {
    this.getRealties();

  }
  componentDidUpdate(prevProps: Readonly<any>, prevState: Readonly<State>, snapshot?: any): void {
    console.log(this.props.page)
    const real_page = Number(this.props.page);
    let realty_objects: HTMLElement | null = document.querySelector('.realty_objects') as HTMLElement;
    let asideWidth = realty_objects ? realty_objects.clientHeight : -1;
    if (this.state.ASideWodth !== asideWidth) {
      this.setState({ ASideWodth: asideWidth })
      const aside = document.querySelector('.StickyASide') as HTMLElement;
      aside.style.height = `${asideWidth}px`;

      
    }
    if (this.state.filter_props.Page !== real_page) {
      this.state.filter_props.Page = real_page;
      this.setState({ pageList: this.transformPageList(real_page) })
      this.getRealties();
      window.scrollTo(0, 0)
    }
  }

  getRealties = () => {
    this.setState({ onLoad: true })
    fetch("/realty_objs/get", {
      method: "POST",
      body: JSON.stringify(this.state.filter_props)
    }).then((res) => res.json()).then((data) => {
      console.log(data)
      this.setState({
        realty_objects: data,
        onLoad: false,
        showChangePager: true
      })
    })
    const searchElement = document.getElementById('Search');
    if (searchElement && !this.main_page) {
      console.log('scroll')
      searchElement.scrollIntoView({ behavior: 'smooth' });
    }
  }


  render(): React.ReactNode {
    const FilterLoad = [];

    return (
      <div className="Search" id="Search">
        <div className="StickyASide">
          <div key={0} className="SearchASide">
            <div></div>
            <button type="button" className="btn btn-light" onClick={this.getRealties}>

              <span>{this.state.onLoad ? '\xa0' : 'Применить'}</span>
              <div className="load_square" style={{ opacity: this.state.onLoad ? 1 : 0 }}></div>
            </button>
            <b>Найти</b>
            <FilterGeo key={0} filter_props={this.state.filter_props} FilterCallback={(item: any) => this.setState(item)}></FilterGeo>
            <b>Тип</b>
            <BuyRent key={1} filter_props={this.state.filter_props} callback={this.setBuyRent}></BuyRent>
            <b>Жилая</b>
            <FilterOfferType key={2} filter_props={this.state.filter_props} callback={this.setFilterOfferType}></FilterOfferType>
            <DinamicASidePart key={3} filter_props={this.state.filter_props} FilterCallback={(item: any) => this.setState(item)}></DinamicASidePart>
          </div>
        </div>

        <div key={1} className="realty_objects">
          {this.state.realty_objects.map((item, index: number) => {
            return (
              <RealtyBlock key={index} object_props={item} onLoad={this.state.onLoad}></RealtyBlock>
            )
          })}
          <div className="pageChoose" style={{ opacity: this.state.showChangePager ? 1 : 0 }}>
            <div className="pageFrame">
              {this.state.pageList.map((item: number, i: number) => {
                return (
                  <div key={i} className="pageButton">
                    <button
                      style={item === Number(this.props.page) ? { backgroundColor: 'rgba(0, 0, 0, 0.2)' } : {}}
                      type="button"
                      className="btn btn-light"
                      onChange={() => null}>
                      {item}
                    </button>
                    <Link to={`/search?page=${item}`} />
                  </div>

                )
              })}
            </div>

          </div>
        </div>
      </div >
    )
  }
}