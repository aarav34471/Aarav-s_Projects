# pull official base image
FROM node:lts-slim

RUN apt-get update && apt-get upgrade -y && rm -rf /var/lib/apt/lists/*

# set work directory
WORKDIR /srv/app/

# add to $PATH
ENV PATH /srv/app/node_modules/.bin:$PATH

# install app dependencies
COPY package.json ./
COPY package-lock.json ./
RUN npm ci


# add app
COPY . ./

# Listen on the container interface.
ENV HOST=0.0.0.0

# Command to run the application
CMD ["npm", "start"]
