import { z } from "zod";

/**
 * Environment validation (plan, V0).
 * Phase A: no variable is required. Phase B adds the Supabase keys here.
 */
const schema = z.object({
  APP_ENV: z.enum(["local", "staging", "production"]).default("local"),
  ENABLE_SIMULATION_ADMIN: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
});

export type Env = z.infer<typeof schema>;

export function parseEnv(source: Record<string, string | undefined>): Env {
  const result = schema.safeParse(source);
  if (!result.success) {
    throw new Error(`Invalid environment: ${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export const env: Env = parseEnv(process.env);

/** The demo banner is shown everywhere except in production (rule 2.6). */
export const isDemo = env.APP_ENV !== "production";
