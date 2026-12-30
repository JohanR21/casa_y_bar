/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './404.html', './js/**/*.js'],
    theme: {
        extend: {
            colors: {
                choclo: { DEFAULT: '#F9B82B', light: '#FFF1C9', dark: '#D98E04' },
                greda: { DEFAULT: '#2A1712', soft: '#4A2E24', muted: '#6E4E40' },
                aji: { DEFAULT: '#BE2A1A', dark: '#97190C' },
                albahaca: '#2C6638'
            },
            fontFamily: {
                sans: ['Karla', 'sans-serif'],
                display: ['Sansita', 'Georgia', 'serif']
            }
        }
    }
};
