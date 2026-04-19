import typography from '@tailwindcss/typography'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
    './content/**/*.md'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0073aa',    // classic blog blue (like tempcut)
        secondary: '#555555',
        accent: '#0073aa',
        neutral: '#f9f9f9',    // very light off-white page bg
        text: '#111111',       // near black body text
        muted: '#555555',      // medium grey secondary text
        border: '#e8e8e8',     // subtle divider
        link: '#0073aa',
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'Helvetica', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif']
      },
      maxWidth: {
        content: '1100px'
      }
    }
  },
  plugins: [
    typography
  ]
}
