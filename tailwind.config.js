/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './**/*{md,vue,ts,js}',
        '!./node_modules/**'
    ],
    prefix: 'tw-',
    theme: { extend: {} },
    plugins: []
}