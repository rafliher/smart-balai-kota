# --- Build stage ---
FROM node:22-alpine AS build
WORKDIR /repo

# Copy the entire monorepo (npm workspaces need it for symlinks)
COPY package.json package-lock.json* ./
COPY tsconfig.base.json ./
COPY packages ./packages
COPY apps/api ./apps/api

RUN npm install --workspaces --include-workspace-root

WORKDIR /repo/apps/api
RUN npx prisma generate
RUN npm run build

# --- Runtime stage ---
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /repo/node_modules /app/node_modules
COPY --from=build /repo/packages /app/packages
COPY --from=build /repo/apps/api/package.json /app/package.json
COPY --from=build /repo/apps/api/dist /app/dist
COPY --from=build /repo/apps/api/prisma /app/prisma

EXPOSE 3001
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
