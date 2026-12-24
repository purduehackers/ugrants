// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";


import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://grants.purduehackers.com",
  image: {
    service: {
      entrypoint: "@lib/sharpdither.ts",
    },
    remotePatterns: [
      {
        protocol: "https",
      },
    ],
  },

  vite: {
    plugins: [tailwindcss()],
  },


  adapter: vercel(),
});
