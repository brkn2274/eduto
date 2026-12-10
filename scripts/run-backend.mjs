// Starts the FastAPI server with the project's virtualenv.
//   node scripts/run-backend.mjs            -> production (serves frontend/dist too)
//   node scripts/run-backend.mjs --reload   -> development (auto reload, API only)
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { venvPython, backendDir } from "./paths.mjs";

const envFile = path.join(backendDir, ".env");
if (existsSync(envFile)) process.loadEnvFile(envFile);

if (!existsSync(venvPython)) {
  console.error("[eduto] backend/.venv bulunamadı. Önce `npm run setup:api` çalıştırın.");
  process.exit(1);
}

const reload = process.argv.includes("--reload");
const host = process.env.HOST ?? (reload ? "127.0.0.1" : "0.0.0.0");
const port = process.env.PORT ?? "8000";

const args = ["-m", "uvicorn", "app.main:app", "--host", host, "--port", port];
if (reload) args.push("--reload", "--reload-dir", "app");
else args.push("--proxy-headers");

const child = spawn(venvPython, args, { cwd: backendDir, stdio: "inherit", env: process.env });
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
child.on("exit", (code) => process.exit(code ?? 0));
