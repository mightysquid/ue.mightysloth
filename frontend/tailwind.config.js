/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ue-deep-blue': '#1a237e',
        'ue-blue': '#283593',
        'ue-light-blue': '#3f51b5',
        'ue-accent-blue': '#448aff',
        'ue-dark': '#0a0a0a',
        'ue-dark-gray': '#1a1a1a',
        'ue-gray': '#2d2d2d',
        'ue-light-gray': '#404040',
      },
      backgroundImage: {
        'ue-gradient-primary': 'linear-gradient(135deg, #1a237e 0%, #283593 50%, #3f51b5 100%)',
        'ue-gradient-dark': 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
        'ue-gradient-accent': 'linear-gradient(135deg, #448aff 0%, #3f51b5 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'fadeInUp': 'fadeInUp 1s ease-out',
        'particleFloat': 'particleFloat 6s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeInUp: {
          from: {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        particleFloat: {
          '0%': {
            transform: 'translateY(100vh) rotate(0deg)',
            opacity: '0',
          },
          '10%': {
            opacity: '0.1',
          },
          '90%': {
            opacity: '0.1',
          },
          '100%': {
            transform: 'translateY(-100px) rotate(360deg)',
            opacity: '0',
          },
        },
      },
      fontFamily: {
        'sans': ['Inter', 'Segoe UI', 'Roboto', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}