import json

from CianParser.CianParser2.main import realty_details, get_recommendations

# data = realty_details("https://www.cian.ru/sale/flat/300969945/")
data = get_recommendations()
print(json.dumps(data, indent=4, ensure_ascii=False))