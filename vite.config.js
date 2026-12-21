import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, 'src');
const outDir = path.resolve(__dirname, 'docs');

const pages = {
  main: 'index.html',
  about: 'pages/about.html',
  creation: 'pages/creation.html',
  sales: 'pages/sales.html',
  markets: 'pages/markets.html',
  article: 'pages/article.html',
  dictionary: 'pages/dictionary.html',
  styleguide: 'pages/styleguide.html'
};

export default defineConfig(({ command, isPreview }) => ({
  root,
  base: command === 'build' || isPreview ? '/nashtamp/' : '/',
  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        Object.entries(pages).map(([name, file]) => [
          name,
          path.resolve(root, file)
        ])
      )
    }
  },
  server: {
    open: true
  }
}));
