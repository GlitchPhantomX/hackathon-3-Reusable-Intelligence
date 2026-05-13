FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy TypeScript config
COPY tsconfig.json ./

# Copy source
COPY src ./src

# Build
RUN npm run build

CMD ["node", "dist/index.js"]