# The Office

Site for The Office: nights, guests, and ticket requests.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tickets

Ticket requests are written to a Google Doc and a Google Sheet. Copy `.env.example` to `.env.local` and fill in:

- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `GOOGLE_DOC_ID`
- `GOOGLE_SHEET_ID`

Share the Doc and the Sheet with that service account as an Editor. Enable the Docs API and the Sheets API for the same Google Cloud project.
