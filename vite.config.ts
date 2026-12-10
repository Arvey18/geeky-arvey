/// <reference types="vitest/config" />
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [react()],
	server: {port: 3000},
	build: {outDir: 'build'},
	css: {
		preprocessorOptions: {
			scss: {
				// The stylesheets use @import, which Sass still supports but warns about.
				silenceDeprecations: ['import', 'global-builtin'],
			},
		},
	},
	test: {
		environment: 'jsdom',
		setupFiles: './src/setupTests.ts',
	},
});
