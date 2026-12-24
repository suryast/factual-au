import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import svelte from "@astrojs/svelte";

export default defineConfig({
  output: "server",
  // Astro 7 defaults to "jsx", which strips the space between inline elements
  // on separate lines ("Claims MonitorBudget 2026"). Keep the old behaviour.
  compressHTML: true,
  adapter: cloudflare({
    mode: "directory"
  }),
  integrations: [svelte()]
});

