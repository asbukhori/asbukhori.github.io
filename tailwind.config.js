export default {
  content: ['./index.html', './remote-job-list.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        chelsea: {
          950: '#040A17',
          900: '#081329',
          800: '#0E2042',
          700: '#142B57',
          blue: '#034694',
          bright: '#0B5ED7',
          sky: '#60A5FA',
          gold: '#DBA111'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
