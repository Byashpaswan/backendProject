# Use official Node.js LTS image
FROM node:18

# Set working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first (better cache for dependencies)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of your application
COPY . .

# Expose the port (change if your app runs on another port)
EXPOSE 5000

# Start the app (runs "npm start" from package.json, which calls `node src/index.js`)
CMD ["npm", "start"]
