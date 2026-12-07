
FROM node:22

LABEL backend_server="ecommerce backend server"

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
