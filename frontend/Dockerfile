FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

ARG VITE_API_BASE_URL=https://computervision-backend.fly.dev
ARG VITE_MOCK_MODE=false
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL} \
    VITE_MOCK_MODE=${VITE_MOCK_MODE}

COPY . .
RUN npm run build

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
