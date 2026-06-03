import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0a0f1e",
          light: "#0d1528",
          card: "#111827",
          border: "#1e2d45",
        },
        teal: {
          accent: "#64ffda",
          dim: "#4ec9b0",
          muted: "rgba(100,255,218,0.1)",
        },
        slate: {
          text: "#8892b0",
          light: "#a8b2d8",
          bright: "#ccd6f6",
          white: "#e6f1ff",
        },
      },
      fontFamily: {
        mono: ["'Fira Code'", "monospace"],
        sans: ["'DM Sans'", "sans-serif"],
        display: ["'Syne'", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.6s ease forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        cursor: "blink 1s step-end infinite",
        // Floating and rotating animations
        "float": "float 4s ease-in-out infinite",
        "float-reverse": "floatReverse 5s ease-in-out infinite",
        "float-spin": "floatSpin 8s ease-in-out infinite",
        "spin-slow": "spinSlow 12s linear infinite",
        "float-rotate": "floatRotate 6s ease-in-out infinite",
        "bounce-float": "bounceFloat 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { 
          from: { opacity: "0" }, 
          to: { opacity: "1" } 
        },
        slideUp: { 
          from: { opacity: "0", transform: "translateY(30px)" }, 
          to: { opacity: "1", transform: "translateY(0)" } 
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(100,255,218,0.1)" },
          "50%": { boxShadow: "0 0 40px rgba(100,255,218,0.2)" },
        },
        blink: { 
          "0%, 100%": { opacity: "1" }, 
          "50%": { opacity: "0" } 
        },
        // New keyframes for floating and rotating
        float: {
          "0%, 100%": { 
            transform: "translateY(0px) rotate(0deg)" 
          },
          "50%": { 
            transform: "translateY(-20px) rotate(3deg)" 
          },
        },
        floatReverse: {
          "0%, 100%": { 
            transform: "translateY(0px) rotate(0deg)" 
          },
          "50%": { 
            transform: "translateY(20px) rotate(-3deg)" 
          },
        },
        floatSpin: {
          "0%": { 
            transform: "translateY(0px) rotate(0deg)" 
          },
          "25%": { 
            transform: "translateY(-15px) rotate(90deg)" 
          },
          "50%": { 
            transform: "translateY(0px) rotate(180deg)" 
          },
          "75%": { 
            transform: "translateY(15px) rotate(270deg)" 
          },
          "100%": { 
            transform: "translateY(0px) rotate(360deg)" 
          },
        },
        spinSlow: {
          "0%": { 
            transform: "rotate(0deg)" 
          },
          "100%": { 
            transform: "rotate(360deg)" 
          },
        },
        floatRotate: {
          "0%": { 
            transform: "translateY(0px) rotate(0deg)" 
          },
          "33%": { 
            transform: "translateY(-10px) rotate(120deg)" 
          },
          "66%": { 
            transform: "translateY(10px) rotate(240deg)" 
          },
          "100%": { 
            transform: "translateY(0px) rotate(360deg)" 
          },
        },
        bounceFloat: {
          "0%, 100%": { 
            transform: "translateY(0px) scale(1)" 
          },
          "50%": { 
            transform: "translateY(-25px) scale(1.05)" 
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;