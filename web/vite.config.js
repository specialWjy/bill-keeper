import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3001,
    open: true,
    proxy: {
      "/api": {
        target: "http://121.41.202.254:3030", // 你的后端
        changeOrigin: true,
        secure: false,
        // ✅ 关键：不要 rewrite！！！
        // rewrite: (path) => path.replace(/^\/api/, '')
      },
    },
  },
});
