
FROM nginx:latest

WORKDIR /app
RUN sudo apt update
RUN sudo apt install snapd
RUN sudo apt-get remove certbot
RUN sudo snap install --classic certbot
sudo ln -s /snap/bin/certbot /usr/bin/certbot
sudo certbot --nginx

RUN git clone https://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@github.com/DynamicCast682/AsABusinessman5.git
RUN mv ./AsABusinessman5/app/dist /var/www/dist
COPY ./AsABusinessman5/app/nginx.conf /etc/nginx/nginx.conf
COPY ./default /etc/nginx/sites-enabled/default
RUN rm -rf /var/www/html




EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

