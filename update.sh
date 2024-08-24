#!/bin/bash

git pull origin main


mv ./app/dist /var/www/dist

sudo service nginx restart

echo end