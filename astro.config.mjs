// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "Lncvrt Games Docs",
      favicon: "https://cdn.lncvrt.xyz/pfp-round.png",
      sidebar: [
        {
          label: "Game Mods",
          autogenerate: { directory: "mods" },
        },
      ],
    }),
  ],
});
