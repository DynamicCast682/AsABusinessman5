
export type FilterRoomsCountType = {
  boolean_numbers_list: [boolean, boolean, boolean, boolean, boolean, boolean],
  atelier: boolean,
  free_layout: boolean
}
export type FilterPriceType = {
  priceFrom: number | null,
  priceTo: number | null
}
export type FilterGeoType = {
  query: string | null
}
export type FilterAreaType = {
  areaFrom: number | null,
  areaTo: number | null,
  siteFrom: number | null,
  siteTo: number | null
}

export type MainPageRequest = {
  page: number,
  sort: string,
  buy_rent: string,
  FilterRoomsCountState: null | FilterRoomsCountType,
  FilterPriceState: null | FilterPriceType,
  FilterGeo: null | FilterGeoType,
  FilterArea: null | FilterAreaType,
  filter_offer_type_choose_array: boolean[],
}


export type TextInfo = any

export type RealtyObject = {
  KeyWay: string,
  OfferTitle: string,
  MainPrice: string,
  PriceInfo: string,
  SpecialGeo: string,
  UndergroundIconWrapper: string,
  Description: string,
  Gallery: string[]
}

export type RealtyObjectsRequest = {
  BuyRent: string
  FilterRoomsCount: FilterRoomsCountType,
  FilterPrice: FilterPriceType,
  FilterGeo: FilterGeoType,
  FilterArea: FilterAreaType,
  Page: number,
  Sort: string | null,
  UlChoose: number,
  LiChoose: number[]
}

export type RealtyObjectsResponse = RealtyObject[]


export type RealtyObjectFullRequest = {
  objectUUID: string
}

export type RealtyObjectFullResponse = any