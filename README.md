# KJ AI Labs

The Next.js portfolio has two statically generated routes, the homepage at `/` and the project directory at `/projects`. Fonts and artwork are served locally.

## Development

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev` for local development.

Run `npm run build && npm test` to compile, check TypeScript, and verify the generated pages. Use `npm start` to preview the production build.

## Updating projects

Edit `app/catalog.ts`. Collection order follows the homepage. Project names sort alphabetically inside each section. A project with a URL renders as an external link. Set a collection's homeUrl only when its homepage illustration should also link out. Blog, Resume and Contact remain inactive in `app/components.tsx`.

## Hosting

Import the repository into Vercel with the Next.js preset, the repository root and production branch `main`. No environment variables are needed. The portfolio can use a custom domain independently of each linked application.
