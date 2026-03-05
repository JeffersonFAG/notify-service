export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF4FF',
          100: '#DCE9FF',
          600: '#2E5090',
          700: '#1E3A8A',
          800: '#192E6E',
          900: '#0F1E4A',
        },
        accent: {
          50: '#FFFBEB',
          400: '#FACC15',
          500: '#EAB308',
        },
        neutral: {
          50: '#F8FAFC',
          200: '#E2E8F0',
          400: '#94A3B8',
          600: '#475569',
          700: '#334155',
        },
      },
    },
  },
  plugins: [],
}