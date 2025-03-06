/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");
 
module.exports = withMT({
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'primary': '#BDF164',
        'vertex': '#65A20D',
        'ui-kit': '#EBFBCA',
      },
    },
  },
  plugins: [],
});
