#!/bin/bash



rm -rf /var/www/dist
mv app/dist /var/www

sudo service nginx restart