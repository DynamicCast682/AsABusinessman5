import json

import httpx
import requests

from CianParser.CianParser2.main import realty_details, get_recommendations

# data = realty_details("https://www.cian.ru/sale/flat/300969945/")
# data = get_recommendations()
# print(json.dumps(data, indent=4, ensure_ascii=False))
# link='https://www.cian.ru/cat.php?room0=1&room1=1&currency=2&deal_type=sale&engine_version=2&offer_type=flat&region=4927&is_by_homeowner=1&office_type[0]=2&office_type[1]=1'
# req = requests.get(link, headers={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:129.0) Gecko/20100101 Firefox/129.0'})
# print(req.text)

data = realty_details('https://www.cian.ru/sale/flat/306467445/')

print(json.dumps(data, indent=4, ensure_ascii=False))