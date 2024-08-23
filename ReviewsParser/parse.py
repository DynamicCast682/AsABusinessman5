from bs4 import BeautifulSoup, NavigableString
import httpx
import psycopg2

# file = open('Приемная комиссия.htm', 'r').read()

connection = psycopg2.connect(
  dbname='postgres',
  user='postgres',
  password='postgresql_pass',
  host='localhost'
)
cursor = connection.cursor()
# drop table reviews;
cursor.execute('''

CREATE TABLE IF NOT EXISTS reviews (
  id serial PRIMARY KEY,
  fullname varchar(500) not null,
  text_ varchar(60000) not null,
  approved boolean not null
);

''')
# cursor.execute(f'''insert into reviews (id, fullname, text_, approved) values (default, 'asdf', 'asdfwefq', false);''')
# connection.commit()
# exit()
number = 0
while True:
  req = httpx.request("GET", f"https://ksota.ru/otzyvy/?PAGEN_1={number}")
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
    cursor.execute(
      f'''insert into reviews (id, fullname, text_, approved) values (default, '{fullname}', '{text}', false);''')
  cursor.execute(f'''
  update reviews set approved = true where id = 1;
  ''')
  cursor.execute(f'''
  DELETE FROM reviews a
WHERE a.id <> (SELECT min(b.id)
                 FROM   reviews b
                 WHERE  a.fullname = b.fullname and a.text_ = b.text_);
  ''')
  connection.commit()

  number += 1
