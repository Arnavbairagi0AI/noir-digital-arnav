import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { ink: "#101010", noir: "#101010", lime: "#C6FF3D", ember: "#E76F32", orange: "#E76F32", char: "#252525", grey: "#777777", soft: "#F2F2F2" },
    fontFamily: {
      display: ["Space Grotesk", "system-ui", "sans-serif"],
      body: ["Inter", "system-ui", "sans-serif"],
      mono: ["IBM Plex Mono", "ui-monospace", "monospace"]
    }
  } },
  plugins: []
};
export default config;
