# CareerTrack backend

An Express API for internship applications. Application records are stored in MongoDB when a valid connection is configured; there is no in-memory or fake persistence.

## Setup

From this directory, install dependencies:

```sh
npm install
```

Copy `.env.example` to `.env` and set `MONGODB_URI` to your MongoDB connection string. `PORT` defaults to `5000`. Never commit `.env`.

## Run

```sh
npm run dev
```

Or use `npm start` for a regular Node.js process. The health endpoint is `GET /api/health`. It reports the actual MongoDB connection state. The HTTP server can start without a configured URI so health remains inspectable, but application routes return `503` until MongoDB connects.

## Application API

- `GET /api/applications` — list applications
- `GET /api/applications/:id` — get one application
- `POST /api/applications` — create an application
- `PUT /api/applications/:id` — update an application
- `DELETE /api/applications/:id` — delete an application

Create and update requests accept JSON with `company`, `role`, optional ISO `appliedDate`, optional `description`, and optional `status` (`Applied`, `Interview`, `Selected`, or `Rejected`). New records default to today's date and `Applied`.

Run the backend tests with `npm test`. Tests use the HTTP app without requiring MongoDB credentials.
