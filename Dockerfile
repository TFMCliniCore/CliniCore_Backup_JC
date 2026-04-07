FROM node:22-alpine


RUN apk add --no-cache postgresql-client

WORKDIR /app

ARG PORT=3000
ENV PORT=${PORT}

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

EXPOSE ${PORT}

CMD ["npm", "run", "start:prod"]
