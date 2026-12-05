import { defineConfig } from 'astro/config';

const previewHost = process.env.PREVIEW_HOST;

export default defineConfig({
  site: 'https://gianv.com',
  vite: {
    preview: {
      allowedHosts: previewHost ? [previewHost] : [],
    },
  },
});
