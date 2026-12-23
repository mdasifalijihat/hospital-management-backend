# Prisma 8 and PostgreSQL

Use PostgreSQL 15 or newer. Set DATABASE_URL in .env to an existing development database. Replace the example username, password and database name. URL-encode special characters in credentials.

## First setup with an empty database

1. Run `pnpm install` and `pnpm contract:emit`.
2. Review the initial migration under `migrations/app/`. It includes User.phone and Post.authorId.
3. Run `pnpm db:migrate` and then `pnpm db:verify`.
4. Run `pnpm build` and `pnpm start`.

For an existing database, verify its schema and migration history before applying changes.

## Schema changes

Edit `prisma/contract.prisma`, run `pnpm contract:emit`, then run `pnpm migration:plan --name describe_change`. Review the plan before running `pnpm db:migrate`. Commit the schema, generated contract.json and contract.d.ts, and migration files together.

Import the shared client from `../prisma/db.js` in files directly under src. The example in src/script.ts writes a sample user.
