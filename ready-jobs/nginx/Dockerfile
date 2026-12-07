FROM nginx:stable-alpine

RUN apk upgrade --no-cache

RUN rm /etc/nginx/conf.d/default.conf

COPY /include.websocket /etc/nginx/app/include.websocket
COPY /include.forwarded /etc/nginx/app/include.forwarded
COPY /nginx.conf /etc/nginx/conf.d

# Expose the port Nginx runs on
EXPOSE 80