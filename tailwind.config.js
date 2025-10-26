/** @type {import('tailwindcss').Config}*/
const config = {
    content: ["./src/**/*.{html,js}"],
    theme: {
        extend: {
            fontFamily: {
                bruno: ['"Bruno Ace SC"', 'sans-serif'],
            },
        },
    },
    plugins: [require('@tailwindcss/typography')],

};

export default config;
