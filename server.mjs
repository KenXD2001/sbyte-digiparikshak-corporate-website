// Application entry point (`npm run dev` / `npm run start`).
// Loads .env before Next boots (plain `next dev` cannot read HOST/PORT from
// .env), validates HOST/PORT/MODE loudly — no defaults or fallbacks in code —
// then starts Next in dev or production mode based on MODE.
// Validation is duplicated in lib/env.ts for code running inside Next
// (server.mjs runs on bare Node and cannot import TypeScript).
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import next from "next";

const envPath = fileURLToPath(new URL("./.env", import.meta.url));

if (typeof process.loadEnvFile !== "function") {
  throw new Error("server.mjs requires Node >= 20.12 (process.loadEnvFile). Upgrade Node.");
}
try {
  process.loadEnvFile(envPath);
} catch (cause) {
  throw new Error(
    `.env file not found or unreadable at ${envPath}. Copy .env.example to .env and set HOST, PORT and MODE.`,
    { cause },
  );
}

const problems = [];
const host = process.env.HOST?.trim();
const port = Number(process.env.PORT);
if (!host) problems.push("HOST is missing or empty");
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  problems.push("PORT must be an integer between 1 and 65535");
}
if (process.env.MODE !== "dev" && process.env.MODE !== "production") {
  problems.push("MODE must be 'dev' or 'production'");
}
if (problems.length > 0) {
  throw new Error(
    `Invalid environment configuration (.env):\n${problems.map((p) => `  - ${p}`).join("\n")}\n` +
      "Set HOST, PORT and MODE in .env (see .env.example). The app does not use defaults.",
  );
}

const dev = process.env.MODE === "dev";
const app = next({ dev, hostname: host, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => {
      handle(req, res);
    }).listen(port, host, () => {
      console.log(`> Ready on http://${host}:${port} (${process.env.MODE})`);
    });
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
