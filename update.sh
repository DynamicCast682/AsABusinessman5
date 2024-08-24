#!/bin/bash

git pull origin main


cp -r ./app/dist /var/www/dist

sudo service nginx restart

echo end