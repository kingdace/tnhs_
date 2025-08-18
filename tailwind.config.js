/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./resources/**/*.blade.php",
        "./resources/**/*.js",
        "./resources/**/*.jsx",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1e3a8a",
                secondary: "#f59e0b",
                accent: "#dc2626",
            },
        },
    },
    plugins: [],
};
