import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// The API key is read from .env (GCRAWL_API_KEY, no VITE_ prefix) and added
// by the dev proxy, so it never ends up in the browser bundle.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api/amazon": {
          target: "https://gcrawlai.com",
          changeOrigin: true,
          rewrite: () => "/gc/api/v1/amazon",
          headers: { "X-API-Key": env.GCRAWL_API_KEY || "" },
        },
      },
    },
  };
});
