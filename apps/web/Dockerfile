# Stage 1: Install dependencies
FROM node:20-alpine AS deps
WORKDIR /app
COPY apps/web/package.json ./
RUN npm install

# Stage 2: Build Next.js app
FROM node:20-alpine AS builder
WORKDIR /app
COPY apps/web/ .
COPY packages/ ./packages/
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

# Stage 3: Run Next.js app
FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.js ./next.config.js
ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "start"]
