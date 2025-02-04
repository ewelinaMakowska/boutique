# Użyj oficjalnego obrazu Node.js jako bazowego
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
# Zainstaluj zależności
RUN npm install
# Skopiuj resztę kodu
COPY . .
RUN npm run build
ENV NODE_ENV=production
EXPOSE 3000
# Uruchom aplikację
CMD ["npm", "start"]
