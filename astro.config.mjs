import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { loadEnv } from "vite";

const env = loadEnv(process.env.NODE_ENV || "development", process.cwd(), "");
const site = (process.env.SITE_URL || env.SITE_URL || "https://pixsstick.com").replace(/\/+$/, "");

export default defineConfig({
  site,
  output: "static",
  server: { port: 8100, host: true },
  vite: { plugins: [tailwindcss()] },
});
