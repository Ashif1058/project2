import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In dev, any request to /api is forwarded to the Express server,
// so the browser never sees the Anthropic API key.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": `http://localhost:${process.env.PORT || 3001}`,
    },
  },
});
