import { PlatformConfigProvider } from "@effect/platform";
import { BunFileSystem } from "@effect/platform-bun";
import { Config, ConfigProvider, Context, Effect, Layer, Schema } from "effect";

const EnvConfig = Config.all({
  supabaseDbUrl: Schema.Config(
    "SUPABASE_DB_URL",
    Schema.Redacted(Schema.NonEmptyString),
  ),
  supabaseDbPassword: Schema.Config(
    "SUPABASE_DB_PASSWORD",
    Schema.Redacted(Schema.NonEmptyString),
  ),
  supabaseProjectId: Schema.Config(
    "SUPABASE_PROJECT_ID",
    Schema.Redacted(Schema.NonEmptyString),
  ),
});

class DotEnvProvider extends Context.Tag("@effect-drizzle/src/env/Env")<
  DotEnvProvider,
  ConfigProvider.ConfigProvider
>() {}

const DotEnvProviderLive = Layer.effect(
  DotEnvProvider,
  Effect.gen(function* () {
    return yield* PlatformConfigProvider.fromDotEnv(".env.local");
  }),
).pipe(Layer.provide(BunFileSystem.layer));

// const DotEnvProviderTest = Layer.effect(
//   DotEnvProvider,
//   Effect.gen(function* () {
//     return yield* PlatformConfigProvider.fromDotEnv(".env.local.test");
//   }).pipe(Effect.provide(BunFileSystem.layer)),
// );

export class Env extends Effect.Service<Env>()("@effect-drizzle/src/env/Env", {
  dependencies: [DotEnvProviderLive],
  effect: Effect.gen(function* () {
    const provider = yield* DotEnvProvider;
    provider.pipe(ConfigProvider.constantCase);
    return yield* provider.load(EnvConfig);
  }),
}) {}
