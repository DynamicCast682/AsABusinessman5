import os

import requests
from pymongo.collection import Collection

print('FastAPI server started')

import pymongo
import uvicorn
from fastapi import FastAPI, Request

import asyncio
import base64
import fnmatch
import random
import time

import httpx
import psycopg2

# conn = psycopg2.connect(
#     host="postgres",
#     database="postgres",
#     user="postgres",
#     password="password",
# )
# cursor = conn.cursor()
ISDOCKER = os.environ.get('ISDOCKER', False) == '1'

parser_ip = 'cian_parser2' if ISDOCKER else 'localhost'
parser_port = 50123

parser_way = f'http://{parser_ip}:{parser_port}'


# while True:
#   try:
#     connection = psycopg2.connect(
#       host="postgres" if ISDOCKER else "localhost",
#       database="postgres",
#       user="postgres",
#       password="postgresql_pass",
#       port='5432',
#     )
#     cursor = connection.cursor()
#     break
#   except:
#     print('postgresql error')
#     time.sleep(1)

# cursor.execute(f'''SET client_encod ing TO 'UTF8';''')
# connection.commit()

app = FastAPI()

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
reviews_db: Collection = mongo.reviews.my_collection
print('mongo_db ready')


# async def random_realty_objs():
#   response = []
#   for i in range(12):
#     response.append({})
#     for mark in client_marks:
#       response[-1][mark] = uuid.uuid4()
#   return response

@app.get("/api/reviews/{count}")
async def reviews(count: int):
  l = list(reviews_db.find({'approved': True}, {"_id": False}))[:count]
  random.shuffle(l)
  return l

def get_all_recs():
  return list(recommendations_db.find({"_id": {"$exists": True}}, {"_id": False, "time": False}))


@app.get("/api/recommendations")
async def recommendations():
  recs = get_all_recs()
  print(recs)
  if not recs:
    while True:
      recs = get_all_recs()
      if recs:
        break
      await asyncio.sleep(1)
  return recs


@app.post("/realty_objs/get")
async def realty_objs_get(request: Request):
  json_request = await request.json()
  # await asyncio.sleep(1)
  # return await random_realty_objs()
  print(json_request)
  realty_result = realty_objects_db.find_one({"filter_request": json_request})
  if realty_result is None:
    post_response = requests.post(f"{parser_way}/realty_objects", json=json_request)
    realty_result = post_response.json()
  else:
    print('cache')
    realty_result = realty_result["realty_objects"]
  return realty_result


@app.get("/realty_objs/realty_details/{id_string}")
async def realty_details(id_string: str):
  # await asyncio.Event().wait()
  real_link = base64.b64decode(id_string.replace('|', '/')).decode('utf-8')
  print(real_link)
  # real_link = 'https://www.cian.ru/sale/flat/305311557/'
  if not fnmatch.fnmatch(real_link, 'https://*.cian.ru/*/*/*'):
    print('link error')
    return {}
  details = realty_details_db.find_one({"link": real_link})
  if details is None:
    async with httpx.AsyncClient() as client:
      post_response = await client.get(f"{parser_way}/realty_details/{id_string}")
      return post_response.json()
  print('cache')
  return details["details"]


@app.get("/api/contact_info")
async def get_phone():
  return {
    # 89118374319
    "phone": '+8 (911) 837-43-19',
    "telegram": 'https://t.me/username',
    'work_time': '09:00 - 23:00',
  }


if __name__ == "__main__":
  uvicorn.run(app, host="0.0.0.0", port=10000)
