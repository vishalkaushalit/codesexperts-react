# CodesExperts

Company website and admin panel, rebuilt from the previous Laravel app.

| Folder    | What it is                                                                            |
| --------- | ------------------------------------------------------------------------------------- |
| `client/` | React 19 + TypeScript + Tailwind CSS 4 (Vite). Public website **and** admin panel.    |
| `server/` | Node.js + Express + TypeScript API. MongoDB data, admin login, image uploads, emails. |

Data is stored in MongoDB (database `codesexperts-react-db`, one collection per former MySQL table). Uploaded images are stored in Vercel Blob; the database keeps each image's public URL.

## Requirements

- Node.js 22.18 or newer (the server runs `.ts` files directly, with no build step)
- A MongoDB database (e.g. MongoDB Atlas). Put its connection string in `MONGODB_URI` in `server/.env`.
- A Vercel Blob store for image uploads. Put its `BLOB_READ_WRITE_TOKEN` in `server/.env`.

## Getting started

```bash
npm run setup                          # install all dependencies
cp server/.env.example server/.env     # then fill in MONGODB_URI, JWT_SECRET and BLOB_READ_WRITE_TOKEN
npm run dev                            # API on :4000, website on http://localhost:5173
```

- Website: http://localhost:5173
- Admin: http://localhost:5173/admin. Sign in with the existing admin account; passwords from Laravel still work.

## Deploying to Vercel

`vercel.json` runs `npm run vercel-build` (`scripts/vercel-build.mjs`), which writes `.vercel/output`:

- the built React app, served from Vercel's CDN;
- one Node function containing the whole Express app. It handles `/api/*`, `/sitemap.xml` and every page URL, and puts each page's SEO tags (from **Admin → Meta Tags**) into the HTML before JavaScript runs, so search engines can read them.

1. Push the repo to GitHub and import it in Vercel (leave Framework Preset as **Other** and Root Directory as the repo root; `vercel.json` sets the commands).
2. **Storage → Create → Blob**, then connect the store to the project. This adds `BLOB_READ_WRITE_TOKEN` automatically.
3. **Settings → Environment Variables**: add `MONGODB_URI`, `MONGODB_DB` and `JWT_SECRET`.
4. In MongoDB Atlas, **Network Access → allow `0.0.0.0/0`**, because Vercel functions don't have fixed IP addresses.
5. Deploy.

Optional variables: `APP_URL` (the sitemap otherwise uses the Vercel production domain) and `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, `ADMIN_EMAIL` for enquiry emails, which are printed to the function log while `SMTP_HOST` is empty.

Image uploads are limited to 4 MB, because Vercel rejects request bodies over 4.5 MB.

## Self-hosting

```bash
npm run build      # builds client/dist
npm start          # Express serves the API and the built site on PORT (default 4000)
```

Set `NODE_ENV=production` along with the variables above. Put the app behind HTTPS; admin cookies are marked `Secure` in production.

## Project structure

```
client/src/
  main.tsx, App.tsx
  routes/        AppRoutes.tsx, AdminRoutes.tsx, ProtectedRoute.tsx
  layouts/       WebsiteLayout.tsx, AdminLayout.tsx
  pages/website/ Home, About, Services, WebDevelopment, Projects, Contact, …
  pages/admin/   One folder per admin section, including dashboard, login, settings and profile
    projects/    index.tsx, add.tsx, edit.tsx, config.ts
  components/    common/ (Carousel, Accordion, RichText), website/, admin/
    admin/crud/  Shared list, table, form and resource types
  config/        adminResources.ts (sections used by the routes and sidebar)
  services/      api.ts
  hooks/, context/, types/, data/, utils/
server/src/
  index.ts       app setup
  routes/        api.ts (JSON API), web.ts (sitemap, SEO injection, serves client/dist)
  controllers/   public, auth, admin, resource (generic CRUD)
  resources/     definitions.ts (table, validation and upload folder per admin table)
  middleware/, utils/, config/
```

### Adding a field or an admin table

For a new field, update the validation rules in `server/src/resources/definitions.ts` and the fields and columns in `client/src/pages/admin/<section>/config.ts`.

For a new section, follow the structure of `client/src/pages/admin/projects/`. Use the server resource key as the folder name and the `resource` value in `config.ts`. Register the section in `client/src/config/adminResources.ts` to include it in both the sidebar and the routes.

| File | Admin URL |
| --- | --- |
| `index.tsx` | `/admin/projects` |
| `add.tsx` | `/admin/projects/new` |
| `edit.tsx` | `/admin/projects/:id/edit` |

## Scripts

| Command             | Does                                   |
| ------------------- | -------------------------------------- |
| `npm run dev`       | API + website with hot reload          |
| `npm run build`     | Type-check and build the client        |
| `npm start`         | Run the server (serves the build)      |
| `npm run typecheck` | Type-check server and client           |
| `npm run vercel-build` | Build `.vercel/output` for Vercel  |
