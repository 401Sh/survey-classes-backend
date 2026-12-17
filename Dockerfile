ARG NODE_VERSION=22

# создание build при помощи dev dependencies
FROM node:${NODE_VERSION}-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# создание конечного образа без dev dependencies на основе build из прошлой стадии
FROM node:${NODE_VERSION}-alpine
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=8000
ENV MEDIA_ROOT_PATH=uploads

RUN mkdir -p uploads && chown node:node uploads
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 8000
CMD ["node", "dist/main.js"]