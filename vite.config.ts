import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter({
        pages: 'build',
        assets: 'build',
        fallback: undefined,
        precompress: false,
        strict: true
      }),
      prerender: {
        handleHttpError: ({ path, message }) => {
          // johann-glock-cv-web.pdf is generated locally by pnpm pdf, not during build — ignore during prerender
          if (path === '/johann-glock-cv-web.pdf') return;
          throw new Error(message);
        },
        handleMissingId: 'fail'
      }
    })
  ],
  server: {
    host: '127.0.0.1',
    port: 0
  }
});
