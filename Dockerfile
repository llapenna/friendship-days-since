FROM node:20-alpine

WORKDIR /app
ENV DATABASE_URL="file:./dev.db"

COPY . ./pnpm-lock.yaml ./package.json ./

RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm db:init
RUN pnpm db:seed
RUN pnpm build

CMD ["pnpm", "start"]