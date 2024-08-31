import fnmatch
import json
import os
import random
import sys

import pymongo
import requests
from bs4 import BeautifulSoup, NavigableString



try:
  remote_mongo = pymongo.MongoClient(f"mongodb://user:mongodb_pass@31.172.64.4:27017/")
except:
  print('remote mongo error')
  exit()


remote_reviews_db = remote_mongo.reviews.my_collection

print(list(remote_reviews_db.find())[:2])
print('mongo connected')

def activate(func):
  if sys.argv.__len__() > 1 and sys.argv[1] == func.__name__:
    print(func.__name__, 'activated')
    func()
  return func

@activate
def test():
  print('yes')


@activate
def _parse():
  input('WARNING')
  number = 0
  while True:
    req = requests.get(f"https://ksota.ru/otzyvy/?PAGEN_1={number}")
    soup = BeautifulSoup(req.text, 'lxml')
    first = soup.find(class_="reply-list")
    objs = first.find_all(class_="reply-item")
    for obj in objs:
      obj: BeautifulSoup | NavigableString
      username = obj.find(class_="user-name").contents[0].__str__().strip().replace('\t', ' ').replace('\n', '').replace(
        '\r', '')
      text = obj.find(class_="reply-text").find('p').text.strip().replace('\t', ' ').replace('\n', '').replace('\r', '')

      fullname = ''.join(list(filter(lambda x: 'а' <= x <= 'я' or 'А' <= x <= 'Я' or x == ' ', username)))
      fullname = ' '.join(fullname.split())
      print(f'{fullname=}')
      print(f'{text=}')
      if fnmatch.fnmatch(text.lower(), '*сота*') or fnmatch.fnmatch(text.lower(), '*соты*'):
        print('skipping')
        continue
      if remote_reviews_db.find_one({'FullName': fullname, 'Text': text}):
        print('already exists')
        continue
      remote_reviews_db.insert_one({
        'FullName': fullname,
        'Text': text,
        'approved': False,
        'watched': 0,
      })
    number += 1

@activate
def _change_watch_bool2int_remote():
  input('WARNING')
  l = list(remote_reviews_db.find())
  for item in l:
    item['watched'] = int(item['watched'])
  remote_reviews_db.delete_many({})
  remote_reviews_db.insert_many(l)
  print('done')

@activate
def _change_watch_bool2int_local():
  input('WARNING')
  local_mongo = pymongo.MongoClient()
  local_reviews_db = local_mongo.reviews.my_collection
  l = list(local_reviews_db.find())
  for item in l:
    item['watched'] = int(item['watched'])
  local_reviews_db.delete_many({})
  local_reviews_db.insert_many(l)
  print('done')

@activate
def _push_remote():
  input('WARNING')
  local_mongo = pymongo.MongoClient()
  local_reviews_db = local_mongo.reviews.my_collection
  remote_reviews_db.delete_many({})
  remote_reviews_db.insert_many(list(local_reviews_db.find()))
  print('pushed')
@activate
def watch():
  local_mongo = pymongo.MongoClient()
  local_reviews_db = local_mongo.reviews.my_collection
  while True:
    reviews: list = list(local_reviews_db.find({'watched': 0, 'approved': False}))


    if not reviews:
      print('end')
      break
    random.shuffle(reviews)
    review = reviews[0]

    # remote_reviews_db.update_one({'_id': review['_id']}, {'$set': {'watched': 1}})
    review_print = review.copy()
    review_print.pop('_id')
    # review_print["Text"] = review_print["Text"].encode('utf-8').decode('utf-8')
    os.system('cls')
    print(f'{list(local_reviews_db.find({"approved": True})).__len__()}/{reviews.__len__()}')
    print('-------------------------------------------')
    print(json.dumps(review_print, indent=4, ensure_ascii=False))

    string = input('[y/n]: ')
    if string == 'y':
      local_reviews_db.update_one({'_id': review['_id']}, {'$set': {'approved': True}})
    elif string == 'n':
      local_reviews_db.update_one({'_id': review['_id']}, {'$set': {'approved': False}})
    else:
      continue
    local_reviews_db.update_one({'_id': review['_id']}, {'$set': {'watched': 2}})



@activate
def all():
  input('WARNING')
  _parse()
  watch()
  print('end')

