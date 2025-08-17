module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './stores/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Light Mode Colors
        'primary-accent': '#FFB86C',
        'secondary-accent': '#FFA040',
        'primary-brown': '#4B3224',
        'background-warm': '#FFF8F0',
        'border-subtle': '#D4A063',
        'icon-inactive': '#8C5E35',
        'tag-light': '#FBEAD6',
        'card-light': '#FFF8F0',
        
        // Dark Mode Colors
        'dark-background': '#2C1E18',
        'dark-card': '#3A271F',
        'dark-border': '#5E3F2A',
        'dark-icon': '#A67D5B',
        'dark-text': '#FBEAD6',
        
        // Legacy colors for backward compatibility
        background: '#FFF8F0',
        'primary-btn': '#FFB86C',
        'tag-bg': '#FBEAD6',
        'icon-bg': '#8C5E35',
      },
    },
  },
  plugins: [],
}; 