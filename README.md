# effect-drizzle

Demo project to feel out the DX of [Effect.ts](https://effect.website), [Drizzle ORM](https://orm.drizzle.team) (using [@effect/sql-drizzle](https://github.com/Effect-TS/effect/tree/main/packages/sql-drizzle)), and [Supabase](https://supabase.com). Pretty nifty stuff.

## Getting Started

Install dependencies
```bash
bun install
```

Add your PostgreSQL database URL to your secrets (I used Supabase but feel free to use any PostgreSQL database)
```bash
touch .env.local
echo SUPABASE_DATABASE_URL=\"<URL>\" >> .env.local
```

Good to go!
```bash
bun run dev
```
