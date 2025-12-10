# 1. Use the official Node.js 22 image
FROM node:22-alpine

# 2. Set working directory
WORKDIR /app

# 3. Copy package files first to install dependencies
COPY package*.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy the rest of your source code
COPY . .

# 6. Expose the port your app runs on
EXPOSE 5000

# 7. Command to run your app
CMD ["npm", " run", "start"]