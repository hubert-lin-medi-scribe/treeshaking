import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        named: "src/entry-named.ts",
        default: "src/entry-default.ts",
      },
    },
    minify: false,
  },
});
