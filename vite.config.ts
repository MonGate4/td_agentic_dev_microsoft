import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  return {
    server: {
      proxy: env.VITE_QUIZ_API_URL
        ? { "/api": { target: env.VITE_QUIZ_API_URL, changeOrigin: true } }
        : undefined,
    },
  };
});
