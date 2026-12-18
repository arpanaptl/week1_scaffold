/** @type {import('tailwindcss').Config} */
export default { content: ['./index.html', './src/**/*.{js,jsx}', './shared-ui/**/*.{js,jsx}'], theme: { extend: { colors: { brand: { 500: '#2563eb', 600: '#1d4ed8' } }, borderRadius: { card: '1rem' } } }, plugins: [] };
