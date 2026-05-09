# Name: Chitambala Sikazwe | Student Number: u25173384
FROM node:20-alpine
ENV NODE_ENV=production
WORKDIR /opt/app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 1337
CMD ["npm", "run", "start"]