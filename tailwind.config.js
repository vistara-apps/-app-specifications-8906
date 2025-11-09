/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222, 47%, 11%)',
        surface: 'hsl(217, 33%, 17%)',
        text: 'hsl(210, 40%, 98%)',
        textMuted: 'hsl(215, 20%, 65%)',
        primary: 'hsl(142, 76%, 36%)',
        accent: 'hsl(24, 95%, 53%)',
        profit: 'hsl(142, 76%, 36%)',
        loss: 'hsl(0, 84%, 60%)',
        warning: 'hsl(38, 92%, 50%)',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.3)',
        'elevated': '0 12px 32px hsla(0, 0%, 0%, 0.4)',
        'glow': '0 0 24px hsla(142, 76%, 36%, 0.3)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
    },
  },
  plugins: [],
}