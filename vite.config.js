

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/eventify/", // REQUIRED FOR CORRECT ASSET LOADING
});
