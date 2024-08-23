#!/bin/bash

git pull origin main

mv ./default /etc/nginx/sites-available/default
mv ./app/dist /var/www/dist

sudo service nginx restart