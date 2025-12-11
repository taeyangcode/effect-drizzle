import { PgDrizzle } from "@effect/sql-drizzle/Pg";
import { PgClient } from "@effect/sql-pg";
import { Effect } from "effect";
import { users } from "./src/db/schema";
import { DrizzleClient, PostgresClient } from "./src/sql";

const program = Effect.gen(function* () {
  const pg = yield* PgClient.PgClient;
  const db = yield* PgDrizzle;

  const _ = yield* pg`
    CREATE TABLE IF NOT EXISTS users (
      id uuid PRIMARY KEY,
      name text NOT NULL
    )
  `;

  yield* db.delete(users);
  yield* db.insert(users).values({ id: crypto.randomUUID(), name: "John Doe" });
  const results = yield* db.select().from(users);

  yield* Effect.log(results);
}).pipe(Effect.provide(PostgresClient), Effect.provide(DrizzleClient));

Effect.runPromise(program);
