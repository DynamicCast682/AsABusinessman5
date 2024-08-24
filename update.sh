#!/bin/bash

git pull origin main


cp -r ./app/dist /var/www/dist

sudo systemctl restart nginx

echo end