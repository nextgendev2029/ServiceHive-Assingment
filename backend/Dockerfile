# Build & Runtime Stage
FROM node:25-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5050
ENV NODE_ENV=production
CMD ["npm", "start"]
