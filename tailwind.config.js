/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,jsx}',
    ],
    theme: {
        extend: {
            colors: {
                'famox-navy': '#001F3F',
                'famox-navy-soft': '#11345A',
                'famox-orange': '#FF6B35',
                'famox-orange-deep': '#E4572A',
                'famox-white': '#FFFFFF',
                'famox-mist': '#F3F4F6',
                'famox-slate': '#6B7280',
            },
            boxShadow: {
                card: '0 10px 30px rgba(0, 31, 63, 0.08)',
                lift: '0 18px 40px rgba(0, 31, 63, 0.14)',
            },
            backgroundImage: {
                'famox-grid':
                    'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
            },
            fontFamily: {
                sans: ['Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
