import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [vue(), tailwindcss()],
    resolve: {
        alias: {
            // Import the package by its published name, resolved to the local source.
            '@amplify-code/book-reader': fileURLToPath(new URL('../src/index.js', import.meta.url)),
        },
    },
});
