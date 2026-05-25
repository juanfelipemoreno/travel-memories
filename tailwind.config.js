/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                tm: {
                    blue: '#1E3A8A',
                    'blue-mid': '#3B82F6',
                    'blue-light': '#DBEAFE',
                    sky: '#38BDF8',
                    gray: '#F8FAFC',
                    'gray-2': '#E2E8F0',
                    'gray-3': '#94A3B8',
                    'gray-4': '#64748B',
                    text: '#0F172A',
                },
            },
            borderRadius: {
                xs: '10px',
                sm: '12px',
                md: '14px',
                lg: '16px',
                xl: '18px',
            },
        },
    },
    plugins: [],
};
