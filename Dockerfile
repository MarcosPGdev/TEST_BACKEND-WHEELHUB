FROM node:20-bookworm-slim

WORKDIR /usr/src/app

COPY package*.json ./


RUN npm ci

COPY . .

RUN mkdir -p data

RUN npm run build && cp swagger.yaml dist/swagger.yaml

EXPOSE 3002

CMD ["npm", "start"]
