const { cpSync, existsSync, rmSync } = require("node:fs");
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const backendDir = __dirname;
const frontendDir = path.resolve(backendDir, "../frontend");
const frontendDist = path.join(frontendDir, "dist");
const backendDist = path.join(backendDir, "dist");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

const build = spawnSync(npm, ["run", "build"], {
  cwd: frontendDir,
  stdio: "inherit",
});

if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

if (!existsSync(frontendDist)) {
  console.error(`Frontend build did not create ${frontendDist}`);
  process.exit(1);
}

rmSync(backendDist, { recursive: true, force: true });
cpSync(frontendDist, backendDist, { recursive: true });
