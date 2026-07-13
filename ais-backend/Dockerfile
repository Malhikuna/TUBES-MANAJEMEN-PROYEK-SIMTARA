FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies needed for node-gyp and prisma
RUN apk add --no-cache python3 make g++ openssl

# Copy dependency files
COPY package.json pnpm-lock.yaml* ./
COPY prisma ./prisma/

# Install pnpm and dependencies
RUN npm install -g pnpm
RUN pnpm install

# Copy source code
COPY . .

# Generate Prisma client
RUN pnpm prisma generate

# Build the application
RUN pnpm build

# --- Production Image ---
FROM node:22-alpine AS runner

WORKDIR /app

# Install openssl for Prisma
RUN apk add --no-cache openssl

# Copy necessary files from builder
COPY --from=builder /app/package.json ./
COPY --from=builder /app/pnpm-lock.yaml* ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

# Expose port (adjust if NestJS runs on a different port, usually 3000)
EXPOSE 3000

# Start the application
CMD ["npm", "run", "start:prod"]
