import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // Update these to match your deployment:
  //   site: 'https://yourusername.github.io'
  //   base: '/your-repo-name'
  site: 'https://ladyaudrey.github.io',
  base: '/DutchFoodModel/',
  integrations: [tailwind()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
