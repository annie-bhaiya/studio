import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://divyansh.live",
  base: process.env.NODE_ENV === "production" ? "/studio/" : "/",
  server: { port: 4324 },
});
