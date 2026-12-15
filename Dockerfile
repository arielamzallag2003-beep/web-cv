# Étape 1 : construction (Node.js, Python, Rust, Clang)
FROM rust:1-bookworm AS build
RUN apt-get update \
 && apt-get install -y --no-install-recommends clang lld python3 nodejs npm \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY . .
RUN npm ci && npm run vendor && npm run build

# Étape 2 : service statique, image Linux minimale
FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
