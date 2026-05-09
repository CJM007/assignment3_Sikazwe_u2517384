# Name: Chitambala Sikazwe | Student Number: u25173384
# Change from 18 to 20
FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]