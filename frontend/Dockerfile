# Stage 1: Build
FROM node:22 AS builder

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the project files
COPY . .

# Build the Vite project
RUN npm run build

# Expose the default Vite port
EXPOSE 3000
