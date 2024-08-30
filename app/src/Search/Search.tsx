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
import { Settings } from "react-ionicons";

type State = {
  filter_props: RealtyObjectsRequest,
  realty_objects: RealtyObjectsResponse,
  onLoad: boolean,
  pageList: number[],
  showChangePager: boolean,
  ASideWodth: number, // Add the missing property
  realty_objects_loaded: RealtyObjectsResponse,
  settings: number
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
      settings: -1,
      pageList: this.transformPageList(1),
      ASideWodth: -1,
      onLoad: false,
      showChangePager: false,
      realty_objects_loaded: [],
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
    setInterval(() => {
      this.widthDidUpdate();
    }, 1000)
    this.widthDidUpdate();
    window.addEventListener('resize', this.widthDidUpdate);
    window.scrollTo(0, 0);
    this.getRealties();

  }
  componentWillUnmount(): void {
    window.removeEventListener('resize', this.widthDidUpdate);
  }
  componentDidUpdate(prevProps: Readonly<any>, prevState: Readonly<State>, snapshot?: any): void {

    const real_page = Number(this.props.page);

    const realty_objectsElement = document.querySelector('.realty_objects') as HTMLElement;
    const searchElement = document.querySelector('.Search') as HTMLElement;
    const SearchASideElement = document.querySelector('.SearchASide') as HTMLElement;

    let realty_objects_height = realty_objectsElement.clientHeight ? realty_objectsElement.clientHeight : 0;
    let SearchASideHeight = SearchASideElement.clientHeight ? SearchASideElement.clientHeight : 0;
    let searchHeight = searchElement.clientHeight ? searchElement.clientHeight : 0;

    if (window.innerWidth < 1265) {
      // searchElement.style.height = `${realty_objects_height}px`;
      searchElement.style.height = `auto`;
    } else {
      searchElement.style.height = `${Math.max(realty_objects_height, SearchASideHeight)}px`;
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
        realty_objects_loaded: data,
        onLoad: false,
        showChangePager: true
      })
    })
    const searchElement = document.getElementById('Search');
    if (searchElement && !this.main_page) {
      searchElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
  widthDidUpdate = () => {
    if (window.innerWidth < 1235) {
      if (this.state.settings !== 1) {
        this.setSettings(0);
      }
      

    } else {
      this.setSettings(1)
    }
    if (this.props.main_page) {
      if (window.innerWidth < 600) {
        this.setState({
          realty_objects: this.state.realty_objects_loaded.slice(0, 6)
        })
      } else {
        this.setState({
          realty_objects: this.state.realty_objects_loaded.slice(0, 4)
        })
      }

    } else {
      this.setState({
        realty_objects: this.state.realty_objects_loaded
      })
    }
    // const searchElement = document.querySelector('.Search') as HTMLElement;

    // const SearchASide = document.querySelector('.SearchASide') as HTMLElement;
    // const realty_objects = document.querySelector('.realty_objects') as HTMLElement;

    // if (window.innerWidth < 1265) {

    //   searchElement.style.height = `${realty_objects.clientHeight ? realty_objects.clientHeight : 0}px`;
    // } else {
    //   const SearchASideHeight = SearchASide.clientHeight ? SearchASide.clientHeight + 20 : 0;
    //   searchElement.style.height = SearchASide.clientHeight ? Math.max(Number(realty_objects.style.height.replace('px', '')), SearchASideHeight) + 'px' : SearchASideHeight.toString() + 'px';
    // }
  }
  setSettings = (item: number) => {
    if (this.state.settings === -1) {
      
    } else if (this.state.settings === 0) {
      if (item === 1) {
        const SearchASide = document.querySelector('.SearchASide') as HTMLElement;
        const ApplyElement = document.querySelector('.Apply') as HTMLElement;

        SearchASide.style.flexDirection = 'column-reverse';
        ApplyElement.style.width = '100%';
        
      }

    } else if (this.state.settings === 1) {

    }
    this.setState({
      settings: item
    })
  }
  SettingsActivate = () => {
    // display all SearchASide childrens 
    console.log('SETTINGS ACTIVATE')
    this.setSettings(1);
    // const children = SearchASide.children;
    // console.log(children)
    // for (let i = 0; i < children.length; ++i) {
    //   const child = children[i] as HTMLElement;
    //   child.style.display = 'block';
    // }
    // SettingsElement.style.display = 'none';


  }

  render(): React.ReactNode {
    const FilterLoad = [];

    return (
      <div className="OuterSearch defaultWidth">
        <div className="Search" id="Search">
          <div className="StickyASide">
            <div key={0} className="SearchASide">
              {/* <div></div> */}
              <button type="button" className="btn btn-light Apply" onClick={this.getRealties}>

                <span>{this.state.onLoad ? '\xa0' : 'Применить'}</span>
                <div className="load_square" style={{ opacity: this.state.onLoad ? 1 : 0 }}></div>
              </button>
              <button type="button" className="Settings" style={this.state.settings === 0 ? {} : { display: 'none' }} onClick={this.SettingsActivate}><Settings /></button>
              <div className="FilterGeoOuter">
                <b>Найти</b>
                <FilterGeo key={0} filter_props={this.state.filter_props} FilterCallback={(item: any) => this.setState(item)}></FilterGeo>
              </div>
              <div className="Outer" style={this.state.settings === 0 ? { display: 'none' } : {}}>
                <b>Тип</b>
                <BuyRent key={1} filter_props={this.state.filter_props} callback={this.setBuyRent}></BuyRent>
              </div>
              <div className="Outer" style={this.state.settings === 0 ? { display: 'none' } : {}}>
                <b>Жилая</b>
                <FilterOfferType key={2} filter_props={this.state.filter_props} callback={this.setFilterOfferType} SettingsActivate={this.SettingsActivate}></FilterOfferType>
              </div>
              <div style={this.state.settings === 0 ? { display: 'none' } : {}}>
                <DinamicASidePart key={3} filter_props={this.state.filter_props} FilterCallback={(item: any) => this.setState(item)}></DinamicASidePart>
              </div>

            </div>
          </div>

          <div key={1} className="realty_objects">
            {this.state.realty_objects.map((item, index: number) => {
              return (
                <RealtyBlock key={index} object_props={item} onLoad={this.state.onLoad}></RealtyBlock>
              )
            })}
            <div className="ContinueSearch" style={{ display: this.props.main_page ? '' : 'none' }}>

            </div>
            <div className="GoSearch" style={this.main_page ? {} : {display: 'none'}}>
              <Link to="/search?page=1">
                Перейти к поиску
              </Link>
            </div>
            <div className="pageChoose" style={{ opacity: this.state.showChangePager ? 1 : 0, display: this.props.main_page ? 'none' : '' }}>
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
                      <a href={`/search?page=${item}`} />
                    </div>

                  )
                })}
              </div>

            </div>
          </div>
        </div >
      </div >
    )
  }
}
