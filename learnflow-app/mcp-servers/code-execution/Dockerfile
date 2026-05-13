FROM node:20-alpine

# Install Python 3.11
RUN apk add --no-cache \
    python3 \
    py3-pip \
    && python3 --version

WORKDIR /app

# Node dependencies
COPY package*.json ./
RUN npm ci --only=production

# TypeScript
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# Create sandbox directory
RUN mkdir -p /tmp/learnflow-sandbox && \
    chmod 777 /tmp/learnflow-sandbox

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD python3 -c "print('healthy')" && node -e "console.log('ok')" || exit 1

CMD ["node", "dist/index.js"]