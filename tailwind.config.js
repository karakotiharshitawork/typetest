/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Premium pastel palette
        'pastel': {
          'purple': '#E9D5FF',
          'purple-light': '#F3E8FF',
          'purple-dark': '#C084FC',
          'blue': '#BFDBFE',
          'blue-light': '#DBEAFE',
          'blue-dark': '#60A5FA',
          'pink': '#FBCFE8',
          'pink-light': '#FCE7F3',
          'pink-dark': '#F472B6',
          'lavender': '#E9D5FF',
          'mint': '#CCFBF1',
          'mint-light': '#F0FDFA',
          'mint-dark': '#5EEAD4',
          'cream': '#FFFBEB',
          'cream-dark': '#FEF3C7',
        },
      },
      backgroundImage: {
        'gradient-pastel': 'linear-gradient(135deg, #F3E8FF 0%, #DBEAFE 25%, #FCE7F3 50%, #F0FDFA 75%, #FFFBEB 100%)',
        'gradient-premium': 'linear-gradient(135deg, #E9D5FF 0%, #BFDBFE 50%, #FBCFE8 100%)',
        'gradient-mint': 'linear-gradient(135deg, #5EEAD4 0%, #CCFBF1 100%)',
      },
      keyframes: {
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(168, 85, 247, 0.6)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'type': {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        'blink': {
          '0%, 49%, 100%': { opacity: '1' },
          '50%, 99%': { opacity: '0' },
        },
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 8s infinite',
        'type': 'type 3.5s steps(40, end)',
        'blink': 'blink 0.7s infinite',
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.1)',
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.3)',
        'glow-blue': '0 0 20px rgba(96, 165, 250, 0.3)',
        'glow-pink': '0 0 20px rgba(236, 72, 153, 0.3)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
}
