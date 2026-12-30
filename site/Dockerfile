# Nita Glow storefront for Google Cloud Run (or any container host).
# Build:  docker build -t nitaglow .        Run: docker run -p 8080:8080 nitaglow
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# Preview builds show a banner and ask search engines not to index the site.
ARG NEXT_PUBLIC_SITE_PREVIEW=1
ENV NEXT_PUBLIC_SITE_PREVIEW=$NEXT_PUBLIC_SITE_PREVIEW
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# prebuild generates every image size into public/_img, then next build.
RUN npm run build

FROM node:22-bookworm-slim AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=8080 HOSTNAME=0.0.0.0
RUN useradd --system --uid 1001 nextjs && mkdir -p /app/.data && chown nextjs /app/.data
COPY --from=build --chown=nextjs /app/.next/standalone ./
COPY --from=build --chown=nextjs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs /app/public ./public
USER nextjs
EXPOSE 8080
CMD ["node", "server.js"]
