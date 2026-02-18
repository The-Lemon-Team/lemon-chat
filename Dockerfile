FROM node:20-alpine

WORKDIR /app

# Copy backend package files and install deps
COPY backend/package*.json ./backend/
RUN cd backend && npm ci --ignore-scripts

# Copy full backend source
COPY backend ./backend

EXPOSE 3001

WORKDIR /app/backend
CMD ["npm", "run", "start:dev"]
