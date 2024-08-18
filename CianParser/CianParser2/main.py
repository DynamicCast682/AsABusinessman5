# offer_seller_type%5B0%5D=2
# p=2 page
import asyncio
import base64
import datetime
import os.path
import pickle
from typing import TypeAlias

import fastapi
import httpx
import pymongo
import uvicorn
from bs4 import BeautifulSoup, Tag
from fastapi import FastAPI
from pymongo.collection import Collection

from Constants import client_marks, details_data_marks
from cianapi.CianApi import CianApi

T: TypeAlias = "Parse"

class AsyncInit(type):
  async def __call__(cls: T, *args, **kwargs) -> T:
    ex: cls = object.__new__(cls)
    await ex.__asyncinit__(*args, **kwargs)
    return ex


def pickle_cache(file_name_: str = None):
  def dec(func):
    async def inner(*args, **kwargs):
      file_name = file_name_
      if file_name is None:
        file_name = f'{func.__name__}.dat'
      if os.path.exists(file_name):
        with open(file_name, 'rb') as file:
          print('cache')
          return pickle.load(file)

      with open(file_name, 'wb') as file:
        print('load')
        if asyncio.iscoroutinefunction(func):
          res = await func(*args, **kwargs)
        else:
          res = func(*args, **kwargs)
        pickle.dump(res, file)
        return res

    return inner

  return dec


class PickleCache:
  test_url = 'https://www.cian.ru/cat.php?deal_type=sale&engine_version=2&offer_seller_type%5B0%5D=2&offer_type=flat&region=1&room1=1&room2=1&room3=1&room4=1&room5=1&room6=1&sort=creation_date_desc'
  test_inner_url1 = 'https://www.cian.ru/sale/flat/302081797/'
  test_inner_url2 = 'https://www.cian.ru/sale/flat/305311557/'

  @pickle_cache(f'test_url.dat')
  async def test_url_text_cache(self: "Parse"):
    return (await self.client.get(self.test_url)).text

  @pickle_cache(f'test_inner_url1.dat')
  async def test_inner_url1_cache(self: "Parse"):
    return (await self.client.get(self.test_inner_url1)).text

  @pickle_cache(f'test_inner_url2.dat')
  async def test_inner_url2_cache(self: "Parse"):
    return (await self.client.get(self.test_inner_url2)).text


class RealtyObj(PickleCache):

  def __init__(self, client, block: BeautifulSoup | Tag):
    ...
    self.images: list[bytes] = []
    self.client = client
    self.block = block
    self.client_data: dict = self._fill_client_data()
    self.__link = self.block.find('a').get('href')
    self.key_way = base64.b64encode(self.__link.encode('utf-8')).replace(b'/', b'|')
    self.images_ready = False
    self.__mini_images_links = self.client_data["Gallery"]

    self.image_ready_signal = asyncio.Queue()
    # asyncio.create_task(self.append_images(self.client_data["Gallery"]))

  def __repr__(self):
    return f'{self.client_data} {self.link}'



  async def append_images(self, array: list[str]):
    tasks = []
    for i in range(array.__len__()):
      tasks.append(asyncio.create_task(self._load_image(array[i])))
    for i in range(array.__len__()):
      res = await tasks[i]
      await self.image_ready_signal.put(res)
      self.images.append(res)

    self.images_ready = True

  async def _load_image(self, url):
    image = b''
    async with self.client.stream("GET", url) as response:
      async for chunk in response.aiter_bytes():
        image += chunk
    return image



  def _fill_client_data(self) -> dict:
    data = dict()
    for data_mark in client_marks:
      data[data_mark] = None
      if data_mark == 'SpecialGeo':
        selector = self.block.select_one(f'[data-name="{data_mark}"] > a')
        if selector is not None:
          data['SpecialGeo'] = selector.text
      elif data_mark == 'UndergroundIconWrapper':
        selector = self.block.select_one(f'[data-name="{data_mark}"]')

        if selector is not None:
          style_list = selector.get('style').split(',')
          for style in style_list:
            right_style = style.strip()
            if 'color:' in right_style:
              value = right_style.split(':')[1].strip()
              data['UndergroundIconWrapper'] = value
              break
      elif data_mark == 'GeoLabel':
        data[data_mark] = self.block.select(f'[data-mark="{data_mark}"]')
      elif data_mark == 'Description':
        selector = self.block.select_one(f'[data-name="{data_mark}"]')
        if selector is not None:
          data[data_mark] = selector.text.replace('\xa0', ' ')
      elif data_mark == 'Gallery':
        selector = self.block.select(f'[data-name="{data_mark}"] ul > li > img')
        if selector is not None:
          data[data_mark] = [x.get('src') for x in selector]
      else:
        selector = self.block.select_one(f'[data-mark="{data_mark}"]')

        if selector is not None:
          data[data_mark] = selector.text.replace('\xa0', ' ')
    return data









class Parse(PickleCache, metaclass=AsyncInit):

  async def __asyncinit__(self):
    self.images: list[bytes] = []
    self.client = await httpx.AsyncClient().__aenter__()


  async def parse_realty(self, link) -> list[dict]:
    req = await self.client.get(link)
    # soup = BeautifulSoup(req.text, 'lxml')
    # await self.test_inner_url1_cache()
    # await self.test_inner_url2_cache()

    # await self.test_url_text_cache()
    soup = BeautifulSoup(req.text, 'lxml')
    cs = 'article[data-name="CardComponent"] > div:nth-child(1)'

    all_blocks = soup.select(cs)
    realty_mass = []
    for block in all_blocks:
      ro = RealtyObj(self.client, block)
      data = ro.client_data
      data.update({"KeyWay": ro.key_way})
      realty_mass.append(data)
    return realty_mass
    # await asyncio.Event().wait()

def realty_details(link: str) -> dict:
  # text: str = await self.test_inner_url2_cache()
  data = dict()
  with httpx.Client() as client:
    # client: AsyncClient
    response = client.get(link)
    soup = BeautifulSoup(response.text, 'lxml')

    for name_mark in details_data_marks:
      data[name_mark] = None
      match name_mark:
        case 'MainNewTitle':
          selector = soup.select_one(f'[data-name="{name_mark}"]')
          if selector is not None:
            data[name_mark] = selector.text
        case 'AddressContainer':
          selector = soup.select_one(f'[data-name="{name_mark}"]')
          if selector is not None:
            text_list = [x.text for x in selector.select(f'a')]
            data[name_mark] = text_list
        case 'UndergroundList':
          selector = soup.select(f'[data-name="{name_mark}"] > [data-name="UndergroundItem"]')
          data['UndergroundList'] = []
          data['UndergroundMinutesList'] = []
          for li in selector:
            underground_name = li.select_one(f'div > a')
            if underground_name is not None:
              underground_name = underground_name.text
            minutes = li.select_one(f'div + span')
            if minutes is not None:
              minutes = minutes.text
            data['UndergroundList'].append(underground_name)
            data['UndergroundMinutesList'].append(minutes)
        case 'NewbuildingPriceInfo':
          selector = soup.select_one(f'[data-name="{name_mark}"]')
          if selector is not None:
            data[name_mark] = selector.text.replace('\xa0', ' ')
        case 'ObjectFactoids':
          selector = soup.select_one(f'[data-name="{name_mark}"]')
          if selector is not None:
            data[name_mark] = selector.__str__()
          # se2 = selector.find_all_next(attrs={'data-name': "ObjectFactoidsItem"})
          # print(se2.__len__())
        case 'Description':
          selector = soup.select_one(f'[data-name="{name_mark}"]')
          if selector is not None:
            data[name_mark] = selector.text
        case 'OfferGallery':
          selector = soup.select_one(f'[data-name="{name_mark}"] [data-name="Scroller"] > ul > li > div > img:nth-last-child(1)')
          if selector is not None:
            mn = set([x.get('src') for x in selector.find_all('img')]) - {None}
            data[name_mark] = list(mn)
        case 'PaginationThumbsComponent':
          data[name_mark] = [x.text for x in soup.select(f'[data-name="OfferGallery"] [data-name="{name_mark}"] > li > a > img[data-name="ThumbComponent"]')]


    # print(data)
    return data

def timecast(time_string: str) -> datetime.datetime:
  return datetime.datetime.strptime(time_string, '%Y-%m-%d %H:%M:%S')

def timeisoformat(this_time: datetime.datetime | str) -> str:
  if type(this_time) is datetime.datetime:
    return this_time.isoformat(sep=' ').split('+')[0]
  return this_time


mongo = pymongo.MongoClient("localhost", 27017)
realty_objects_db: Collection = mongo.realty_objects.my_collection
realty_details_db: Collection = mongo.realty_details.my_collection
cian_api: CianApi = CianApi()


app = FastAPI()
print("CIAN PARSER")

@app.post("/realty_objects")
async def get_objects(request: fastapi.Request):
  json_response = await request.json()
  print(json_response)
  link = cian_api.get_url_to_pars(json_response)
  parse = await Parse()
  realty_objects = await parse.parse_realty(link)
  print(realty_objects)
  realty_objects_db.insert_one(
    {"filter_request": json_response,
     "realty_objects": realty_objects,
     "time": timeisoformat(datetime.datetime.now())}
  )

  return realty_objects




@app.get("/realty_details/{base64_link}")
async def get_realty_details(base64_link: str):
  link = base64.b64decode(base64_link.replace('|', '/')).decode('utf-8')
  db_res = realty_details_db.find_one({"link": link})
  if db_res is not None:
    print('cache')
    return db_res["details"]
  details = realty_details(link)
  print(details)
  # realty_details_db.insert_one({
  #   "link": link,
  #   "base64_link": base64_link,
  #   "details": details
  # })
  return details



if __name__ == '__main__':
  uvicorn.run(app, port=50123)
