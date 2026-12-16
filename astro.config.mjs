// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Render pages per request so this template can be deployed on any domain.
  // Canonical, OpenGraph and sitemap URLs use the incoming request origin.
  output: "server",
  trailingSlash: "never",
  // No image optimization used on this site (plain <img>/<iframe>), so skip the
  // Cloudflare Images binding and keep the deploy free of extra provisioned
  // bindings.
  adapter: cloudflare({ imageService: "passthrough" }),

  vite: {
    plugins: [tailwindcss()],
  },
});
