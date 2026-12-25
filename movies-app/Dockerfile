FROM node:24

WORKDIR /app

# Copy the package files and install first, to use layer caching
COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
