# offer_seller_type%5B0%5D=2
# p=2 page
import requests

print('Parser server started')
import asyncio
import base64
import datetime
import os.path
import pickle
import random
import time
from typing import TypeAlias, Any

import fastapi
import httpx
import pymongo
import uvicorn
from bs4 import BeautifulSoup, Tag
from fastapi import FastAPI
from pymongo.collection import Collection
from uvicorn import Config, Server

from Constants import client_marks, details_data_marks
from cianapi.CianApi import CianApi

T: TypeAlias = "Parse"

DEBUG = False

ISDOCKER = os.environ.get('ISDOCKER', False) == '1'


class AsyncInit(type):
  async def __call__(cls: T, *args, **kwargs) -> T:
    ex: cls = object.__new__(cls)
    await ex.__asyncinit__(*args, **kwargs)
    return ex


def pickle_cache(file_name_: str = None):
  def dec(func):
    def inner(*args, **kwargs):
      file_name = file_name_
      if file_name is None:
        file_name = f'{func.__name__}.dat'
      if os.path.exists(file_name):
        with open(file_name, 'rb') as file:
          print('cache')
          return pickle.load(file)

      with open(file_name, 'wb') as file:
        print('load')
        # if asyncio.iscoroutinefunction(func):
        #   res = await func(*args, **kwargs)
        # else:
        #   res = func(*args, **kwargs)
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
  def test_inner_url2_cache(self: "Parse"):
    return
    # return (await self.client.get(self.test_inner_url2)).text

  @pickle_cache(f'test_recommendations.dat')
  def test_recommendations_cache(self: "Parse"):
    return requests.get('https://www.cian.ru/recommendations/')


class RealtyObj(PickleCache):

  def __init__(self, block: BeautifulSoup | Tag):
    ...
    self.images: list[bytes] = []
    self.block = block
    self.client_data: dict = self._fill_client_data()
    self.__link = self.block.find('a').get('href')
    self.key_way = base64.b64encode(self.__link.encode('utf-8')).replace(b'/', b'|')
    self.images_ready = False
    self.__mini_images_links = self.client_data["Gallery"]

    self.image_ready_signal = asyncio.Queue()
    # asyncio.create_task(self.append_images(self.client_data["Gallery"]))

  def __repr__(self):
    return f'{self.client_data} {self.__link}'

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


def parse_realty(link) -> list[dict]:
  # soup = BeautifulSoup(req.text, 'lxml')
  # await self.test_inner_url1_cache()
  # await self.test_inner_url2_cache()

  # await self.test_url_text_cache()
  req = requests.get(link)
  # p = open('site2.html', 'w')
  # p.write(req.text)
  # p.close()
  soup = BeautifulSoup(req.text, 'lxml')
  cs = 'article[data-name="CardComponent"] > div:nth-child(1)'
  all_blocks = soup.select(cs)
  realty_mass = []
  for block in all_blocks:
    ro = RealtyObj(block)
    data = ro.client_data
    data.update({"KeyWay": ro.key_way})
    realty_mass.append(data)
  return realty_mass












def realty_details(link: str) -> dict | None:
  if DEBUG:
    response = type("A", tuple(), {'text': PickleCache().test_inner_url2_cache()})
  else:
    response = requests.get(link)
  # p = open('site.html', 'w')
  # p.write(response.text)
  # p.close()
  data: dict[Any] = dict()

  soup = BeautifulSoup(response.text, 'lxml')
  if soup.select_one(f'article > h5[class="error-code"]') is not None:
    return None
  for name_mark in details_data_marks:
    data[name_mark] = None
    match name_mark:
      case 'PriceInfo':
        selector = soup.select_one(f'[data-name="{name_mark}"] > [data-testid="price-amount"]')
        if selector is not None:
          data[name_mark] = selector.text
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
        data[name_mark] = []
        for li in selector:
          li = BeautifulSoup(li.__str__(), 'lxml')
          underground_name = li.select_one(f'[data-name="UndergroundItem"] > a')
          if underground_name is not None:
            underground_name = underground_name.text
          minutes = li.select_one(f'[data-name="UndergroundItem"] > span')
          if minutes is not None:
            minutes = minutes.text

          underground_svg = li.select_one(f'[data-name="UndergroundItem"] > div > span')
          if underground_svg is not None:
            underground_svg = underground_svg.__str__()
          data[name_mark].append({
            "name": underground_name,
            "minutes": minutes,
            "svg": underground_svg
          })
      case 'NewbuildingPriceInfo':
        selector = soup.select_one(f'[data-name="{name_mark}"]')
        if selector is not None:
          data[name_mark] = selector.text.replace('\xa0', ' ')
      case 'ObjectFactoids':
        selector = soup.select(f'[data-name="{name_mark}"] > [data-name="ObjectFactoidsItem"]')
        print('ObjectFactoids')
        data['ObjectFactoids'] = []
        for li in selector:
          picture = li.select_one(f'picture > img')
          name_value = li.select(f'div:nth-child(2) > span')
          if picture is not None:
            picture = picture.get('src')
          if name_value is not None:
            name_value = [x.text for x in name_value]
          data['ObjectFactoids'].append({
            'picture': picture,
            'name': name_value[0],
            'value': name_value[1]
          })

      case 'Description':
        selector = soup.select_one(f'[data-name="{name_mark}"]')
        if selector is not None:
          data[name_mark] = selector.text
      case 'OfferGallery':
        # print(soup.select_one(f'[data-name="{name_mark}"] [data-name="Scroller"] '))
        selector = soup.select(
          f'[data-name="{name_mark}"] [data-name="Scroller"] > ul > li > div > img:nth-last-child(1)')
        if selector is not None:
          mn = set([x.get('src') for x in selector]) - {None}
          data[name_mark] = list(mn)
      case 'PaginationThumbsComponent':
        data[name_mark] = [x.get('src') for x in soup.select(
          f'[data-name="OfferGallery"] [data-name="{name_mark}"] > li > a > img[data-name="ThumbComponent"]')]
      case 'ObjectSummaryTitle':
        selector = soup.select_one(f'[data-name="{name_mark}"]')
        if selector is not None:
          data[name_mark] = selector.text
      case 'OfferFactItem':
        data[name_mark] = []
        selector = soup.select(f'[data-name="OfferFactItem"]')
        for li in selector:

          spans = li.select(f'span')
          key, value, *_ = spans
          if key is not None:
            key = key.text
          if value is not None:
            value = value.text
          data[name_mark].append({
            "key": key,
            "value": value
          })
      case 'OfferSummaryInfoLayout':
        selector = soup.select(f'[data-name="OfferSummaryInfoLayout"] > [data-name="OfferSummaryInfoGroup"]')
        data[name_mark] = []
        for li in selector:
          li = BeautifulSoup(li.__str__(), 'lxml')
          next_block = {
            "title": None,
            "containers": []
          }

          title = li.select_one(f'thead h2')
          if title is None:
            title_divs = li.select(f'[data-name="OfferSummaryInfoGroup"] > div:nth-child(1) > *')
            # print(f'{title_divs=}')
            # print(title_divs[0].text)
            if title_divs:
              title = title_divs[0]
          if title is not None:
            title = title.text
          next_block["title"] = title

          params = li.select(f'[data-name="OfferSummaryInfoItem"]')
          storage = []
          for lili in params:
            key_value = lili.select(f'p')
            key = None
            value = None
            if key_value[0] is not None:
              key = key_value[0].text.replace('\xa0', ' ')
            if key_value[1] is not None:
              value = key_value[1].text.replace('\xa0', ' ')
            storage.append({
              "key": key,
              "value": value
            })
          random.shuffle(storage)
          next_block["containers"] = storage
          data[name_mark].append(next_block)
        # print(data[name_mark] )

  # print(data)
  return data


def get_recommendations():
  print('get_recommendations')
  if DEBUG:
    text = PickleCache().test_recommendations_cache()
  else:
    response = requests.get('https://www.cian.ru/recommendations/')
    text = response.text
  print('text ready')
  soup = BeautifulSoup(text, 'lxml')
  RecommendationsContainer = soup.select('[data-name="RecommendationsContainer"]')
  recommendations = []
  for rec in RecommendationsContainer:
    RecommendationImages = rec.select('[data-name="RecommendationOffer"] > a > div > ul > li > img')
    RecommendationImages = [x.get('src') for x in RecommendationImages]
    LinkArea = rec.select_one('[data-name="LinkArea"]')
    LinkArea = BeautifulSoup(LinkArea.__str__(), 'lxml')
    _link = LinkArea.select_one('[data-name="LinkArea"] > a')
    link = None
    if _link is not None:
      _link = _link.get('href')
      link = base64.b64encode(_link.encode('utf-8')).decode('utf-8').replace('/', '|')

    Underground = LinkArea.select_one('[data-name="Underground"]')
    Underground = BeautifulSoup(Underground.__str__(), 'lxml')
    UndergroundIcon = Underground.select_one('[data-name="UndergroundIcon"]')
    UndergroundIcon = BeautifulSoup(UndergroundIcon.__str__(), 'lxml').__str__()
    UndergroundName = Underground.select_one('[data-name="Underground"] > span')
    if UndergroundName is not None:
      UndergroundName = UndergroundName.text
    GeoTravelTime = Underground.select_one('[data-name="GeoTravelTime"]')
    if GeoTravelTime is not None:
      GeoTravelTime = GeoTravelTime.text
    Price = LinkArea.select('[data-name="LinkArea"] > div')
    if Price.__len__() > 0:
      Price = Price[0].text
    OtherInfo = LinkArea.select('[data-name="LinkArea"] > a')
    if OtherInfo.__len__() > 1:
      OtherInfo = OtherInfo[1].text
    Geo = LinkArea.select_one('[data-name="LinkArea"] > div:nth-last-child(1)')
    if Geo is not None:
      Geo = Geo.text
    recommendations.append({
      "UndergroundIcon": UndergroundIcon,
      "UndergroundName": UndergroundName,
      "GeoTravelTime": GeoTravelTime,
      "Price": Price,
      "OtherInfo": OtherInfo,
      "Geo": Geo,
      "RecommendationImages": RecommendationImages,
      "Link": link,
      "time": timeisoformat(datetime.datetime.now())
    })
  return recommendations


def timecast(time_string: str) -> datetime.datetime:
  return datetime.datetime.strptime(time_string, '%Y-%m-%d %H:%M:%S')


def timeisoformat(this_time: datetime.datetime | str) -> str:

  if type(this_time) is datetime.datetime:
    time_string = this_time.isoformat(sep=' ').split('+')[0]
    time_string = time_string.split('.')[0]
    return time_string
  return this_time

MONGOREMOTE = True

if ISDOCKER:
  while True:
    try:
      mongo = pymongo.MongoClient(f"mongodb://user:mongodb_pass@mongodb:27017/")
      break
    except:
      print('mongodb error')
      time.sleep(1)
elif MONGOREMOTE:
  mongo = pymongo.MongoClient(f"mongodb://user:mongodb_pass@31.172.64.4:27017/")
else:
  mongo = pymongo.MongoClient()
realty_objects_db: Collection = mongo.realty_objects.my_collection
realty_details_db: Collection = mongo.realty_details.my_collection
recommendations_db: Collection = mongo.recommendations.my_collection
print('mongo_db ready')

cian_api: CianApi = CianApi()

app = FastAPI()
print("CIAN PARSER")


async def recommendations():
  if recommendations_db.find_one() is not None:
    rec_time = recommendations_db.find_one().get('time', '2021-01-01 00:00:00')
    rec_time = timecast(rec_time)
    if (datetime.datetime.now() - rec_time) >= datetime.timedelta(hours=2):
      recommendations_db.delete_many({})
    else:
      return
  while True:
    print('recommendations parse')

    recommendations = get_recommendations()
    recommendations_db.insert_many(recommendations)
    print(f'{recommendations=}')
    await asyncio.sleep(60 * 60 * 2)


@app.get('/api/ping')
async def ping():
  return 'yes'


@app.post("/realty_objects")
async def get_objects(request: fastapi.Request):
  json_response = await request.json()
  print(json_response)
  link = cian_api.get_url_to_pars(json_response)
  print(f'{link=}')
  realty_objects = parse_realty(link)
  print(realty_objects)
  if DEBUG:
    print('DEBUG')
    return realty_objects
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

  st = datetime.datetime.now()
  details = realty_details(link)
  en = datetime.datetime.now()
  print('seconds', (en - st).total_seconds())
  print(details)
  if DEBUG:
    print('DEBUG')
    return details
  if details is None:
    details = {
      "error": True
    }
  realty_details_db.insert_one({
    "link": link,
    "base64_link": base64_link,
    "details": details,
    "time": timeisoformat(datetime.datetime.now())
  })
  return details


async def main():
  config = Config(app=app, host="0.0.0.0", port=50123, log_level="info")
  server = Server(config)
  asyncio.create_task(recommendations())
  await server.serve()


if __name__ == "__main__":
  asyncio.run(main())
