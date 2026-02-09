# Customer Data App

A Next.js application that fetches customer data from a public API, stores it in MongoDB, and displays the stored data.

## Data Flow

```
┌────────────────────┐    POST   ┌──────────────────┐    Store   ┌─────────┐
│  Public API        │ ────────▶ │ /api/customers/  │ ─────────▶ │ MongoDB │
│ (JSONPlaceholder)  │           │     sync         │            │         │
└────────────────────┘           └──────────────────┘            └────┬────┘
                                                                      │
┌────────────────────┐    Display  ┌─────────────────┐    Fetch  ┌────┴────┐
│  Frontend Page     │ ◀────────── │ /api/customers  │◀──────────│ MongoDB │
└────────────────────┘             └─────────────────┘           └─────────┘
```

1. **Sync**: user clicks "Sync from API" → POST to `/api/customers/sync` → Fetches from JSONPlaceholder → Stores in MongoDB (with duplicate handling via upsert)
2. **Display**: frontend fetches from `/api/customers` → Returns stored data from MongoDB → Displays in table

## Design Decisions

- **MongoDB Native Driver**: Used instead of Mongoose for simplicity - no schema validation needed for this use case
- **Upsert for Duplicates**: Uses `bulkWrite` with `updateOne` + `upsert:true` to prevent duplicate entries based on `externalId`
- **Connection Pooling**: In development, reuses connection across hot reloads via global variable
- **Server-side Sync**: API fetches external data server-side to avoid CORS issues

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env.local` with your MongoDB URI:
   ```
   MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/happenix
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET  | `/api/customers` | fetch all customers from database |
| POST | `/api/customers/sync` | sync data from public API to database |
