import { z } from "zod";

/**
 * Validated server environment. HOST/PORT/MODE live only in .env — code has
 * no defaults or fallbacks. Importing this module throws loudly when the
 * configuration is missing/invalid, so misconfiguration fails at startup
 * instead of silently serving on wrong values. Server-only: never import
 * from client components.
 */
const schema = z.object({
  HOST: z.string().trim().min(1, "HOST must not be empty"),
  PORT: z.coerce.number().int("PORT must be an integer").min(1).max(65535),
  MODE: z.enum(["dev", "production"]),
});

const result = schema.safeParse(process.env);
if (!result.success) {
  const details = result.error.issues
    .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  throw new Error(
    `Invalid environment configuration (.env):\n${details}\n` +
      "Set HOST, PORT and MODE in .env (see .env.example). The app does not use defaults.",
  );
}

export const env = {
  host: result.data.HOST,
  port: result.data.PORT,
  mode: result.data.MODE,
} as const;

export type AppMode = (typeof env)["mode"];
