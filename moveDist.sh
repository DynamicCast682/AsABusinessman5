#!/bin/bash





rm -rf /var/www/dist
cp -r app/dist /var/www

sudo service nginx restart