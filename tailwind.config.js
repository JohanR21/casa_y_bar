/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './js/**/*.js'],
    theme: {
        extend: {
            colors: {
                dark: { DEFAULT: '#111518', surface: '#1A2026', lighter: '#252D35' },
                wood: { DEFAULT: '#C19B6C', dark: '#A68255', light: '#DBC19D' }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['"Playfair Display"', 'serif']
            }
        }
    }
};
