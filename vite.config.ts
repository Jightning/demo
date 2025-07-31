import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		tailwindcss()
	],
	server: {
		proxy: {
			// Proxy requests starting with '/anthropic' to the Anthropic API
			'/anthropic': {
				target: 'https://api.anthropic.com',
				changeOrigin: true, // Needed for virtual hosted sites
				rewrite: (path) => path.replace(/^\/anthropic/, ''), // Remove the '/api' prefix when forwarding
				secure: true, // Ensure HTTPS is used for the target
			},
		},
	},
})
