# syntax=docker/dockerfile:1.7

FROM node:20-bookworm AS builder
WORKDIR /work
COPY app/package*.json ./
RUN npm ci --include=dev --no-audit --no-fund
COPY app/ ./
RUN npm run build

FROM nginx:1.27-alpine AS runtime
COPY --from=builder /work/dist /usr/share/nginx/html
EXPOSE 80
