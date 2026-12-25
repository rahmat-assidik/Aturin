import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";
import { loadEnv } from "vite";

const envDir = fileURLToPath(new URL("../..", import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, envDir, "");
  const authUrl = env.VITE_NEON_AUTH_URL || env.NEON_AUTH_BASE_URL || "";

  return {
    envDir,
    define: {
      "import.meta.env.VITE_NEON_AUTH_URL": JSON.stringify(authUrl),
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      proxy: {
        "/api": "http://localhost:3001",
      },
    },
  };
});
