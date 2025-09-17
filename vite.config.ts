import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import * as path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react(), svgr({ include: "**/*.svg?react" })],
  resolve: {
    alias: {
      components: path.resolve(__dirname, "src/components"),
      constants: path.resolve(__dirname, "src/constants"),
      contexts: path.resolve(__dirname, "src/contexts"),
      reducers: path.resolve(__dirname, "src/reducers"),
      types: path.resolve(__dirname, "src/types"),
    },
  },
});
