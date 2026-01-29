/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Cyberpunk Palette
                neon: {
                    blue: '#00f3ff',
                    pink: '#ff00ff',
                    green: '#0aff00',
                    purple: '#bd00ff',
                },
                bg: {
                    dark: '#050505',
                    panel: '#111111',
                }
            }
        },
    },
    plugins: [],
}
