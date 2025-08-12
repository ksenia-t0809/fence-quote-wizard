/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./css/**/*.{scss,css}",
    "./js/**/*.js",
    "./*.html"
  ],
  theme: { 
    screens: {
      sm: '576px',
      md: '768px',
      lg: '992px',
      xl: '1200px',
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
      },
      screens: {
        sm: '576px',
        md: '768px',
        lg: '992px',
        xl: '1228px',
      },
    },
    fontFamily: {
      sans: ['DM Sans', 'sans-serif']
    },
    colors: {
      transparent: 'transparent',
      black: '#000',
      white: '#fff',
      text: '#2B2B2B',
      primary: '#2A3E4C',
      primary_light: '#3D5261',
      secondary: '#16DB93',
      grey: '#7A7A7A',
      grey_100: '#EEF0F3'
    },
    fontSize: {
      sm: ['0.875rem', '1rem'],
      base: ['1rem', '1.625rem', '400'],
      md: ['1.25rem', '1.5rem'],
      lg: ['1.5rem', '1.813rem'],
      xl: ['2rem', '2.375rem'],
      '2xl': ['2.5rem', '2.813rem'],
      '3xl' : ['3rem', '3.375rem']
    },
    extend: {} 
  },
  plugins: []
}