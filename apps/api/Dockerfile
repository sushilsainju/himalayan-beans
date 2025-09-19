#API DOCKERFILE
# Stage 1: Install dependencies
FROM node:20-alpine AS deps
WORKDIR /app
COPY apps/api/package.json ./
RUN npm install

# Stage 2: Build backend
FROM node:20-alpine AS builder
WORKDIR /app
COPY apps/api/ .
COPY packages/types/ ./packages/types/
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

# Stage 3: Run backend
FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json
COPY scripts/wait-for-it.sh /app/wait-for-it.sh
RUN chmod +x /app/wait-for-it.sh

ENV NODE_ENV=production
EXPOSE 4000

# Wait for Postgres, run migrations if any, then start NestJS
CMD ["sh", "-c", "./wait-for-it.sh postgres:5432 && npm run start:prod"]
