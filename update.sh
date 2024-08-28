#!/bin/bash

git pull origin main

cd app
npm run build

cp -r ./dist /var/www/dist

sudo systemctl restart nginx

echo end