import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "unit-price-calculator",
    compatibilityDate: "2026-10-31",
  },
});
