# MERN Portfolio (Full Stack)

A full-stack portfolio app built with the MERN stack:
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose

## Project Structure

```
protfolio/
  client/   # React frontend
  server/   # Express + MongoDB API
```

## Features

- Dynamic portfolio data loaded from MongoDB
- Auto-seeded default profile data on first run
- Contact form that stores messages in MongoDB
- Clean responsive layout with a distinct visual style
- API endpoints for reading and updating portfolio data

## API Endpoints

- `GET /api/health` - health check
- `GET /api/portfolio` - fetch portfolio data
- `PUT /api/portfolio` - update portfolio data
- `POST /api/contact` - submit a contact message

## Setup

### 1) Install dependencies

From project root:

```bash
npm run install:all
```

### 2) Configure environment files

Server:

```bash
cp server/.env.example server/.env
```

Client:

```bash
cp client/.env.example client/.env
```

Update values as needed, especially:
- `MONGODB_URI` in `server/.env`
- `CLIENT_ORIGIN` in `server/.env`
- `VITE_API_BASE_URL` in `client/.env`

### 3) Start MongoDB

Run MongoDB locally (or use MongoDB Atlas and set `MONGODB_URI` accordingly).

### 4) Run both apps

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Customizing Portfolio Content

Edit starter content in:
- `server/src/data/defaultPortfolio.js`

Or update live data via:
- `PUT /api/portfolio`

## Production

Build frontend:

```bash
npm run build
```

Start backend:

```bash
npm run start
```
