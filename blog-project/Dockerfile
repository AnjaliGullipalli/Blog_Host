# ---- Frontend build ----
FROM node:20-alpine AS frontend-build
WORKDIR /app/anjali-blog-frontend
COPY anjali-blog-frontend/package*.json ./
RUN npm ci
COPY anjali-blog-frontend/ ./
RUN npm run build

# ---- Backend runtime ----
FROM node:20-alpine AS backend
WORKDIR /app/anjali_blog_backend
COPY anjali_blog_backend/package*.json ./
RUN npm ci --omit=dev
COPY anjali_blog_backend/ ./
COPY --from=frontend-build /app/anjali-blog-frontend/build /app/anjali-blog-frontend/build

ENV NODE_ENV=production
EXPOSE 5000
CMD ["node", "server.js"]
