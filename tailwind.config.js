/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,css}",
    "./examples/**/*.{html,js}",
    "./dist/**/*.{html,js}",
    // Safelist para asegurar que las clases de botones se incluyan
    "./safelist.txt"
  ],
  safelist: [
    'btn',
    'btn-primary',
    'btn-secondary', 
    'btn-outline',
    'btn-sm',
    'btn-md',
    'btn-lg',
    'btn-full',
    'btn-loading'
  ],
  theme: {
    extend: {
      colors: {
        // Colores actualizados basados en análisis detallado de las imágenes
        'greco': {
          50: '#fefce8',
          100: '#fef3c7', 
          200: '#fde68a',
          300: '#fcd34d',
          400: '#f9d71c', // Fondo base - amarillo dorado más vibrante
          500: '#eab308', // Hover fondo
          600: '#ca8a04', // Active
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12'
        },
        'greco-text': {
          normal: '#8b4513', // Marrón para texto normal
          hover: '#d2691e'   // Naranja para texto hover  
        },
        'greco-border': {
          outer: '#d4af37', // Borde externo dorado
          inner: '#f4e4bc', // Borde interno claro
          'outer-hover': '#b8860b', // Borde externo hover
          'inner-hover': '#ffe4b5'  // Borde interno hover
        }
      },
      fontFamily: {
        'greco': ['Inter', 'system-ui', 'sans-serif']
      },
      fontSize: {
        'btn': ['14px', '20px']
      },
      borderRadius: {
        'btn': '8px' // Aumentado para coincidir mejor
      },
      boxShadow: {
        'btn': '0 2px 4px 0 rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)',
        'btn-hover': '0 4px 8px 0 rgba(0, 0, 0, 0.15), inset 0 1px 0 0 rgba(255, 255, 255, 0.3)'
      }
    },
  },
  plugins: [],
}