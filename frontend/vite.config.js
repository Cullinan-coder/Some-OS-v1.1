import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    base: './', // Electron için önemli: göreceli yollar kullan
    server: {
        port: 5173,
        strictPort: true
    }
})
