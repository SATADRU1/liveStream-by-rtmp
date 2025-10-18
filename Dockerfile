# Stage 1: Build the application
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
COPY nuxt.config.ts ./
RUN npm ci --production=false

# Copy source code and build
COPY . .
RUN npm run build

# Stage 2: Create production image
FROM node:22-alpine AS runner

WORKDIR /app

# Install production dependencies only
COPY --from=builder /app/package*.json ./
RUN npm ci --only=production

# Copy built assets
COPY --from=builder /app/.output ./.output

# Create a non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S -u 1001 -G nodejs nodeuser && \
    chown -R nodeuser:nodejs /app

USER nodeuser

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD node .output/server/index.mjs health

EXPOSE 3000

ENV NUXT_HOST=0.0.0.0
ENV NODE_ENV=production

ENTRYPOINT ["node", ".output/server/index.mjs"]

# Stage 3: Nginx with RTMP module
FROM alpine:latest AS nginx-rtmp

# Install dependencies
RUN apk add --no-cache \
    nginx \
    nginx-mod-rtmp \
    ffmpeg \
    curl

# Create necessary directories
RUN mkdir -p /var/www/html/hls /var/www/html/dash /var/www/html/recordings /var/cache/nginx

# Remove default nginx config
RUN rm -rf /etc/nginx/conf.d/default.conf

# Copy custom nginx config
COPY --from=builder /app/nginx/nginx.conf /etc/nginx/nginx.conf

# Copy built assets from builder
COPY --from=builder /app/.output/public /var/www/html

# Set proper permissions
RUN chown -R nginx:nginx /var/www/html /var/cache/nginx

# Expose ports
EXPOSE 80 1935

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
