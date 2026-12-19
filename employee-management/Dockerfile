
# Stage 1: Build Angular application
FROM node:22-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build Angular application
RUN npm run build

# Stage 2: Nginx web server
FROM nginx:alpine

# Copy Angular production build
COPY --from=build /app/dist/employee-management/browser /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]

#to run the docker image -> docker build -t employee-frontend . 
# docker run -d -p 80:80 employee-frontend to run the docker image - > docker run -d -p 4200:80 --name employee-frontend employee-frontend

