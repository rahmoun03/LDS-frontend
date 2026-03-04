# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

# Install production deps only
RUN npm install

COPY . .

RUN npm run build


# Production stage
FROM nginx:1.25-alpine AS production

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]


# Development stage
FROM node:18-alpine AS development

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev)
RUN npm install

# Copy source code
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]



# ### 1. Build Stage ###
# FROM node:18-alpine AS build

# WORKDIR /app

# # Copy package.json and install dependencies
# COPY package*.json ./
# RUN npm install

# # Copy the rest of the application code
# COPY . .

# # Build the project
# RUN npm run build

# ### 2. Production Stage ###
# FROM nginx:stable-alpine

# # Copy the built files from the build stage
# COPY --from=build /app/dist /usr/share/nginx/html

# # Remove default Nginx config
# # RUN rm /etc/nginx/conf.d/default.conf # This line is not strictly needed if we overwrite it

# # ✅ ADD THIS LINE: Copy the custom config for client-side routing
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# EXPOSE 80