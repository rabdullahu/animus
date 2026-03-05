/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                tesla: {
                    'white': '#FFFFFF',
                    '100': '#F4F4F4',
                    '200': '#E2E2E2',
                    '300': '#A3A3A3',
                    '800': '#222222',
                    '900': '#111111',
                    '950': '#000000',
                },
                accent: {
                    DEFAULT: '#3B82F6',
                    hover: '#2563EB',
                    light: '#60A5FA',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
