import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, symlinkSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const builds = join(root, ".pages-build");
mkdirSync(builds, { recursive: true });
const stage = mkdtempSync(join(builds, "site-"));

for (const path of ["app", "components", "lib", "public", "next.config.mjs", "package.json", "pnpm-lock.yaml"]) {
  cpSync(join(root, path), join(stage, path), {
    recursive: true,
    filter: (source) => relative(root, source) !== "app" + sep + "api",
  });
}

symlinkSync(join(root, "node_modules"), join(stage, "node_modules"), process.platform === "win32" ? "junction" : "dir");
execFileSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
  cwd: stage,
  stdio: "inherit",
  env: {
    ...process.env,
    GITHUB_PAGES_BASE_PATH: "/patisserie-yassmine/boutique",
    GITHUB_PAGES_PROJECT_ROOT: root,
  },
});

console.log("Export GitHub Pages : " + join(stage, "out"));
