/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "../packages/chat-ui/src/**/*.{js,ts,jsx,tsx}",
    "../packages/ui-lib/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        telegram: {
          primary: "#3390ec",
          "sent-bg": "#eeffde",
          "received-bg-light": "#ffffff",
          "received-bg-dark": "#2b2b2b",
          "bg-light": "#f0f0f0",
          "bg-dark": "#1c1c1e",
          "sidebar-light": "#ffffff",
          "sidebar-dark": "#2b2b2b",
        },
      },
    },
  },
  plugins: [],
};
