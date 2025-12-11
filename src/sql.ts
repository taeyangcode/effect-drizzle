import * as PgDrizzle from "@effect/sql-drizzle/Pg";
import { PgClient } from "@effect/sql-pg";
import { Config, Effect, Layer } from "effect";
import { Env } from "./env";

export const PostgresClient = Layer.unwrapEffect(
  Effect.gen(function* () {
    const { supabaseDbUrl } = yield* Env;
    return PgClient.layerConfig({
      url: Config.succeed(supabaseDbUrl),
    });
  }).pipe(Effect.provide(Env.Default)),
);

export const DrizzleClient = PgDrizzle.layer.pipe(
  Layer.provide(PostgresClient),
);
