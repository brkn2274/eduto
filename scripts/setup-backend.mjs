// Creates backend/.venv and installs the Python requirements.
// Runs automatically after `npm install` (postinstall) and via `npm run setup:api`.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { venvPython, backendDir, rootDir } from "./paths.mjs";
import path from "node:path";

if (process.env.EDUTO_SKIP_PY === "1") {
  console.log("[eduto] EDUTO_SKIP_PY=1 — Python kurulumu atlandı.");
  process.exit(0);
}

function findSystemPython() {
  const candidates = process.platform === "win32" ? ["py", "python", "python3"] : ["python3", "python"];
  for (const cmd of candidates) {
    const res = spawnSync(cmd, ["--version"], { encoding: "utf8" });
    if (res.status === 0) return cmd;
  }
  return null;
}

function run(cmd, args) {
  const res = spawnSync(cmd, args, { stdio: "inherit", cwd: rootDir });
  if (res.status !== 0) {
    console.error(`\n[eduto] Komut başarısız oldu: ${cmd} ${args.join(" ")}`);
    process.exit(res.status ?? 1);
  }
}

if (!existsSync(venvPython)) {
  const sys = findSystemPython();
  if (!sys) {
    console.error("[eduto] Python 3.10+ bulunamadı. Lütfen Python kurup `npm run setup:api` komutunu çalıştırın.");
    process.exit(1);
  }
  console.log(`[eduto] Sanal ortam oluşturuluyor (${sys})…`);
  run(sys, ["-m", "venv", path.join(backendDir, ".venv")]);
}

console.log("[eduto] Python bağımlılıkları kuruluyor…");
run(venvPython, ["-m", "pip", "install", "--disable-pip-version-check", "-q", "-r", path.join(backendDir, "requirements.txt")]);
console.log("[eduto] Backend hazır.");
