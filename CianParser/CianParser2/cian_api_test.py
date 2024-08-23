import asyncio

from cianapi.CianApi import CianApi

from cianapi.models import Item

# initializing cian object
# from requests.models import PreparedRequest
# url = 'http://example.com/search?q=question'
# params = {'lang':'en','tag':'python'}
# req = PreparedRequest()
# req.prepare_url(url, params)
# print(req.url)
# cian = CianApi()
# # url = cian.get_url_to_pars()
# params = {
# 			"query": "Москва",
# 			"regionId": "1",
# 			"isCoworkingSearch": "false",
# 			"dealType": "sale",
# 			"offerType": "flat",
# 			"source": "mainpage",
# 		}
# url = cian.get_url_to_pars(buy_type='buy', building_type='private')
# print(url)



class Test:
  # @staticmethod
  async def get(self):
    print('yes')
    self.s = 5
    await asyncio.sleep(1)
    print('yes')
    self.s = 10
    return 55
  def __init__(self):
    self.s = 2
    self.d = asyncio.create_task(self.get())
    print(self.s)


async def main():
  d = Test()
  while True:
    await asyncio.sleep(0.1)
    print(d.s)
  await asyncio.Event().wait()

asyncio.run(main())
#
# # location for parsing
# city = "Москва"
#
# # getting items list
# items: list[Item] = cian.parse_items(
#     buy_type="buy",
#     building_type="private",
#     location=city,
#     price_from=1_000_000,
#     price_to=3_000_000
# )
# # items[0].