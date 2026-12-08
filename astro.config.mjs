// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // A toolbar de dev injeta um link "Learn more" e JS extra que derrubam o Lighthouse no modo dev.
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()]
  }
});