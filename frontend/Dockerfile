FROM node:20-alpine

# working directory inside container
WORKDIR /app

# copy package files first (cache optimization)
COPY package*.json ./

# install dependencies
RUN npm install

# copy source code
COPY . .

# expose vite port
EXPOSE 5173

# run dev server
CMD ["npm", "run", "dev", "--", "--host"]
