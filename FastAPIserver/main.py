import datetime
import json
import os

import requests
from fastapi.openapi.models import Response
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

REMOTE_PARSER = True

if ISDOCKER:
  parser_ip = 'cian_parser2'
elif REMOTE_PARSER:
  parser_ip = '31.172.64.4'
else:
  parser_ip = 'localhost'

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
  print('MONGOREMOTE')
  mongo = pymongo.MongoClient(f"mongodb://user:mongodb_pass@31.172.64.4:27017/")

else:
  mongo = pymongo.MongoClient()

realty_objects_db: Collection = mongo.realty_objects.my_collection
realty_details_db: Collection = mongo.realty_details.my_collection
recommendations_db: Collection = mongo.recommendations.my_collection
reviews_db: Collection = mongo.reviews.my_collection
FreeConsultation_db: Collection = mongo.FreeConsultation.my_collection
visit_db = mongo.visit.my_collection
print('mongo_db ready')


# async def random_realty_objs():
#   response = []
#   for i in range(12):
#     response.append({})
#     for mark in client_marks:
#       response[-1][mark] = uuid.uuid4()
#   return response
def timecast(time_string: str) -> datetime.datetime:
  return datetime.datetime.strptime(time_string, '%Y-%m-%d %H:%M:%S')


def timeisoformat(this_time: datetime.datetime | str) -> str:
  if type(this_time) is datetime.datetime:
    time_string = this_time.isoformat(sep=' ').split('+')[0]
    time_string = time_string.split('.')[0]
    return time_string
  return this_time


@app.get('/api/visit/main')
async def visit_main(request: Request):
  ip = request.headers.get("X-Real-IP", None)
  if ip is None:
    return
  ip_data = visit_db.find_one({"ip": ip})
  if ip_data is None:
    visit_db.insert_one({
      "ip": ip,
      "count": 1,
      "last_visit": timeisoformat(datetime.datetime.now())
    })
  else:
    visit_db.update_one({"ip": ip}, {"$set": {
      "count": ip_data["count"] + 1,
      "last_visit": timeisoformat(datetime.datetime.now())
    }})

@app.post("/api/free_consultation")
async def free_cons(request: Request):
  json_response = await request.json()
  json_response['time'] = timeisoformat(datetime.datetime.now())
  print(json_response)
  FreeConsultation_db.insert_one(json_response)
  # remove all outdated records
  new_cons = []
  for con in FreeConsultation_db.find():
    if "time" not in con:
      continue
    if timecast(con['time']) > datetime.datetime.now() - datetime.timedelta(days=7):
      new_cons.append(con)
  FreeConsultation_db.delete_many({})
  FreeConsultation_db.insert_many(new_cons)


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
  # print(recs)
  if not recs:
    while True:
      recs = get_all_recs()
      if recs:
        break
      await asyncio.sleep(1)
  return recs


async def realty_objects_ask(json_request):
  async with httpx.AsyncClient() as client:
    post_response = await client.post(f"{parser_way}/realty_objects", json=json_request)
    # print(post_response.text)
    return post_response.json()


@app.post("/realty_objs/get")
async def realty_objs_get(request: Request):
  json_request = await request.json()
  print(json_request)
  realty_result = realty_objects_db.find_one({"filter_request": json_request})
  if realty_result is None:
    return await realty_objects_ask(json_request)
  elif ("time" not in realty_result) or (datetime.datetime.now() - timecast(realty_result["time"])) > datetime.timedelta(days=1):
    realty_objects_db.delete_one({"_id": realty_result["_id"]})
    return await realty_objects_ask(json_request)
  print('cache')
  return realty_result["realty_objects"]


async def realty_details_ask(id_string):
  async with httpx.AsyncClient() as client:
    post_response = await client.get(f"{parser_way}/realty_details/{id_string}")
    return post_response.json()


@app.get("/realty_objs/realty_details/{id_string}")
async def realty_details(id_string: str):
  real_link = base64.b64decode(id_string.replace('|', '/')).decode('utf-8')
  print(real_link)
  if not fnmatch.fnmatch(real_link, 'https://*.cian.ru/*/*/*'):
    print('link error')
    return {}
  details = realty_details_db.find_one({"link": real_link})
  if details is None:
    return await realty_details_ask(id_string)

  elif ("time" not in details) or (datetime.datetime.now() - timecast(details["time"])) > datetime.timedelta(days=1):
    realty_details_db.delete_one({"_id": details["_id"]})
    return await realty_details_ask(id_string)
  print('cache')
  return details["details"]


@app.get("/api/contact_info")
async def get_phone():
  # need to say browser that this is need to cache
  headers = {
    "Cache-Control": "public, max-age=3600",  # Cache for 1 hour
    "Expires": (datetime.datetime.utcnow() + datetime.timedelta(hours=1)).strftime("%a, %d %b %Y %H:%M:%S GMT")
  }
  with open('contact_info.json', 'rb') as file:
    return json.load(file)
    # return Response(content=json.dumps(json.load(file)),
    #                 headers=headers,
    #                 media_type="application/json")


if __name__ == "__main__":
  uvicorn.run(app, host="0.0.0.0", port=10000)
