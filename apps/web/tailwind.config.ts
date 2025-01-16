import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ald: { navy: "#12263A", chalk: "#F3F0E7", mustard: "#C89612", paper: "#E8E2D4" },
      },
      fontFamily: { sans: ["var(--font-sans)"], serif: ["var(--font-serif)"] },
    },
  },
  plugins: [],
};
export default config;
