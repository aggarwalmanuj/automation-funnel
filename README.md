This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Waitlist + Admin (Azure Cosmos DB)

The waitlist form persists submissions to **Azure Cosmos DB**, and `/admin` is a
password-protected panel to view, search, and export them.

### Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable             | Required | Notes                                                                 |
| -------------------- | -------- | --------------------------------------------------------------------- |
| `COSMOS_ENDPOINT`    | yes      | Account URI, e.g. `https://your-account.documents.azure.com:443/`     |
| `COSMOS_KEY`         | yes      | Primary key (server-only — never shipped to the browser)              |
| `COSMOS_DATABASE`    | no       | Database id, defaults to `waitlist-db`                                 |
| `ADMIN_API_PASSWORD` | yes      | Password for `/admin`. If unset, **all admin routes fail closed (401)** |

> Without `COSMOS_ENDPOINT`/`COSMOS_KEY`, the public form returns a friendly
> 503 and the admin panel shows a "database not configured" state — the app
> still builds and runs locally.

### Creating the Cosmos DB account in Azure

1. In the [Azure Portal](https://portal.azure.com), create a resource →
   **Azure Cosmos DB** → **Azure Cosmos DB for NoSQL**.
2. Choose the **Serverless** capacity mode (more than enough for a waitlist, and
   you only pay per request).
3. Once it's provisioned, open the account → **Keys** blade.
   - `COSMOS_ENDPOINT` = the **URI**.
   - `COSMOS_KEY` = the **PRIMARY KEY**.
4. That's it — no manual database or container setup. On the first submission the
   app calls `createIfNotExists` for the `waitlist-db` database and a `waitlist`
   container (partition key `/email`).

### How it fits together

- `lib/server/cosmos-db.ts` — lazy `CosmosClient` singleton, one-time
  `ensureInitialized()`, and all reads/writes (parameterized queries only).
- `lib/server/admin-auth.ts` — constant-time `X-Admin-Password` check, fail-closed.
- `app/api/waitlist` — public `POST` (zod-validated, rate-limited, dedupes by email).
- `app/api/admin/waitlist[/search|/export]` — admin-only list, search, and CSV export.
- `app/admin` — client panel; the password lives in `sessionStorage` only and is
  sent as the `X-Admin-Password` header on every request. The route is `noindex`
  and disallowed in `robots.txt`.

All Cosmos/admin code is under `lib/server/` and imports `server-only`, so
secrets never reach the client bundle.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
