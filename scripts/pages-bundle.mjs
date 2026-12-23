// The Astro Cloudflare adapter builds for Workers (dist/client + dist/server).
// This site is hosted on Cloudflare Pages, which wants one folder with the
// server code in _worker.js/. Assemble that folder in dist-pages/.
import { cp, rm, writeFile } from "node:fs/promises";

const out = "dist-pages";
await rm(out, { recursive: true, force: true });
await cp("dist/client", out, { recursive: true });
await cp("dist/server", `${out}/_worker.js`, {
  recursive: true,
  filter: (path) => !path.endsWith("wrangler.json"),
});
await writeFile(`${out}/_worker.js/index.js`, 'export { default } from "./entry.mjs";\n');
await rm(`${out}/.assetsignore`, { force: true });
