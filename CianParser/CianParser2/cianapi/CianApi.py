from functools import lru_cache
from typing import Dict
import json

import httpx
import requests
from requests import PreparedRequest
from selenium import webdriver
from selenium.webdriver.common.by import By
from webdriver_manager.chrome import ChromeDriverManager
from bs4 import BeautifulSoup


class CianApi:
  """cian mobile api wrapper"""

  def __init__(self):
    """__init__ function"""

    self._type_dict_: dict = {
      "rent": "rent",
      "buy": "sale"
    }

    self._building_type_dict_: dict = {
      "company": None,
      "private": 1,
      "": None,
      None: None
    }

    self._link_api_: str = "https://api.cian.ru"

    self.city: str = "Москва"

  def get_url_to_pars(
          self,
          response
  ) -> str:
    print(response)
    params = {}
    buy_type: str = response.get("BuyRent", 'buy')
    building_type: str = 'private'
    location: str = response.get("FilterGeo", {}).get("query", "Москва")
    location = "Москва" if location == '' else location
    print(location)

    price_from: int = response.get("FilterPrice", {}).get("priceFrom", None)
    price_to: int = response.get("FilterPrice", {}).get("priceTo", None)

    area_from: int = response.get("FilterArea", {}).get("areaFrom", None)
    area_to: int = response.get("FilterArea", {}).get("areaTo", None)

    site_from: int = response.get("FilterArea", {}).get("siteFrom", None)
    site_to: int = response.get("FilterArea", {}).get("siteTo", None)

    atelier: bool = response.get("FilterRoomsCount", {}).get("atelier", None)
    free_layout: bool = response.get("FilterRoomsCount", {}).get("free_layout", None)


    filter_sort = response.get("Sort", None)

    boolean_numbers_list = response.get("FilterRoomsCount", {}).get('boolean_numbers_list', [True, True, False, False, False, False])

    FilterArea = {
      'minarea': area_from,
      'maxarea': area_to,
      'minsite': site_from,
      'maxsite': site_to
    }
    FilterPrice = {
      'maxprice': price_to,
      'minprice': price_from,
    }

    ul: int = response.get("UlChoose", 0)
    lis: list[int] = response.get("LiChoose", [0, 1])

    offer_type = 'flat'
    offer_type_mass: list[str] = []
    match ul:
      case 0:
        params.update({'room9': '1' if atelier else None, 'room7': '1' if free_layout else None})
        params.update({f'room{i}': '1' if boolean_numbers_list[i] else None for i in range(6)})
        for i in range(lis.__len__()):
          number = 0
          match lis[i]:
            case 0:
              number = 2
            case 1:
              number = 1
          offer_type_mass.append(f'office_type[{i}]={number}')
      case 2:
        params.update(FilterArea)
        offer_type = 'suburban'
        for i in range(lis.__len__()):
          number = 0
          match lis[i]:
            case 0:
              number = 1
            case 1:
              number = 2
            case 2:
              number = 4
            case 3:
              number = 3
          offer_type_mass.append(f'office_type[{i}]={number}')
      case 3:
        params.update(FilterArea)
        offer_type = 'offices'
        offer_type_mass.append(f'office_type[0]=6')

    location_id: int = self._get_location_id(location)

    # get request params
    params.update(FilterPrice)
    params.update({
      'currency': '2',
      'deal_type': self._type_dict_.get(buy_type),
      'engine_version': '2',
      'offer_type': offer_type,
      'region': location_id,
      'is_by_homeowner': self._building_type_dict_[building_type],
      'sort': filter_sort
    })

    url = "https://www.cian.ru/cat.php"
    url_to_parse_ = self._get_req_url(url, params)
    # url_to_parse_ += '&offer_seller_type%5B0%5D=2'
    url_to_parse_ += '&' + '&'.join(offer_type_mass)

    return url_to_parse_

  @lru_cache(None)
  def _get_location_id(self, keyword_: str) -> int:
    """getting location id by user's input

    Args:
      keyword_ (str): location (user input)

    Returns:
      int: location id

    """
    params = {
      "query": keyword_,
      "regionId": "1",
      "isCoworkingSearch": "false",
      "dealType": "sale",
      "offerType": "flat",
      "source": "mainpage",
    }

    url = self._get_req_url(f"{self._link_api_}/geo-suggest/v2/suggest/", params)
    print(url)
    result = httpx.request("GET", url).json()

    if not result['data']['suggestions']['cities']['items']:
      return 1

    return result['data']['suggestions']['cities']['items'][0]['id']

  def _get_req_url(self, url: str, params: dict) -> str:
    """getting url formated with get-request payload

    Args:
      url (str): full path to method
      params (dict): get-request payload

    Returns:
      str: url with formatted get request
    """
    req = PreparedRequest()
    req.prepare_url(url, params)
    return req.url


if __name__ == '__main__':
  s = CianApi().get_url_to_pars()
  print(s)
