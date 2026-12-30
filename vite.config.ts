import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
	// Relative asset paths: the site is served from a subfolder
	base: './',
	plugins: [react(), tailwindcss()]
});
