# Stage 1: Build the application
FROM node:24-alpine AS build

# Set the working directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# Run the build command (typically nests build)
RUN npm run build

# Stage 2: Run the application
FROM node:24-alpine AS production

# Set the working directory
WORKDIR /usr/src/app

# Copy production dependencies and the built app from the build stage
COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/package*.json ./
COPY --from=build /usr/src/app/dist ./dist

# Expose the port the NestJS app runs on (default is 3000)
EXPOSE 3000

# Command to start the application in production mode
CMD [ "node", "dist/main" ]