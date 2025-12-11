/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        '3xl': '0 35px 60px -12px rgba(0, 0, 0, 0.25)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "blob": {
          "0%": {
            transform: "translate(0px, 0px) scale(1) rotate(0deg)",
          },
          "33%": {
            transform: "translate(30px, -50px) scale(1.1) rotate(2deg)",
          },
          "66%": {
            transform: "translate(-20px, 20px) scale(0.9) rotate(-1deg)",
          },
          "100%": {
            transform: "translate(0px, 0px) scale(1) rotate(0deg)",
          },
        },
        "ultra-smooth": {
          "0%, 100%": {
            transform: "scale(1) rotate(0deg)",
            filter: "hue-rotate(0deg) brightness(1) saturate(1)",
          },
          "25%": {
            transform: "scale(1.02) rotate(0.5deg)",
            filter: "hue-rotate(5deg) brightness(1.1) saturate(1.2)",
          },
          "50%": {
            transform: "scale(1.01) rotate(0deg)",
            filter: "hue-rotate(10deg) brightness(1.05) saturate(1.1)",
          },
          "75%": {
            transform: "scale(1.02) rotate(-0.5deg)",
            filter: "hue-rotate(5deg) brightness(1.1) saturate(1.2)",
          },
        },
        "ultra-smooth-reverse": {
          "0%, 100%": {
            transform: "scale(1) rotate(0deg)",
            filter: "hue-rotate(0deg) brightness(1) saturate(1)",
          },
          "25%": {
            transform: "scale(1.02) rotate(-0.5deg)",
            filter: "hue-rotate(-5deg) brightness(1.1) saturate(1.2)",
          },
          "50%": {
            transform: "scale(1.01) rotate(0deg)",
            filter: "hue-rotate(-10deg) brightness(1.05) saturate(1.1)",
          },
          "75%": {
            transform: "scale(1.02) rotate(0.5deg)",
            filter: "hue-rotate(-5deg) brightness(1.1) saturate(1.2)",
          },
        },
        "mega-morph": {
          "0%, 100%": {
            borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
            transform: "rotate(0deg) scale(1)",
          },
          "25%": {
            borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%",
            transform: "rotate(1deg) scale(1.02)",
          },
          "50%": {
            borderRadius: "70% 30% 40% 60% / 40% 70% 60% 30%",
            transform: "rotate(0deg) scale(0.98)",
          },
          "75%": {
            borderRadius: "40% 70% 60% 30% / 70% 40% 30% 60%",
            transform: "rotate(-1deg) scale(1.01)",
          },
        },
        "mega-morph-reverse": {
          "0%, 100%": {
            borderRadius: "40% 60% 70% 30% / 40% 70% 30% 60%",
            transform: "rotate(0deg) scale(1)",
          },
          "25%": {
            borderRadius: "70% 30% 40% 60% / 60% 40% 60% 30%",
            transform: "rotate(-1deg) scale(1.02)",
          },
          "50%": {
            borderRadius: "30% 70% 60% 40% / 70% 30% 40% 60%",
            transform: "rotate(0deg) scale(0.98)",
          },
          "75%": {
            borderRadius: "60% 40% 30% 70% / 30% 60% 70% 40%",
            transform: "rotate(1deg) scale(1.01)",
          },
        },
        "float-ultra": {
          "0%, 100%": {
            transform: "translateY(0px) rotate(0deg) scale(1)",
          },
          "50%": {
            transform: "translateY(-20px) rotate(10deg) scale(1.05)",
          },
        },
        "float-particle": {
          "0%, 100%": {
            transform: "translateY(0px) translateX(0px) scale(1)",
            opacity: 0.6,
          },
          "50%": {
            transform: "translateY(-30px) translateX(10px) scale(1.2)",
            opacity: 1,
          },
        },
        "float-particle-slow": {
          "0%, 100%": {
            transform: "translateY(0px) translateX(0px) scale(1) rotate(0deg)",
            opacity: 0.4,
          },
          "50%": {
            transform: "translateY(-40px) translateX(-15px) scale(1.3) rotate(180deg)",
            opacity: 0.8,
          },
        },
        "text-glow": {
          "0%, 100%": {
            textShadow: "0 0 20px rgba(255,255,255,0.5), 0 0 40px rgba(255,255,255,0.3)",
          },
          "50%": {
            textShadow: "0 0 30px rgba(255,255,255,0.8), 0 0 60px rgba(255,255,255,0.5)",
          },
        },
        "pulse-glow": {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(255,255,255,0.3), inset 0 0 20px rgba(255,255,255,0.1)",
          },
          "50%": {
            boxShadow: "0 0 40px rgba(255,255,255,0.6), inset 0 0 30px rgba(255,255,255,0.2)",
          },
        },
        "pulse-slow": {
          "0%, 100%": {
            opacity: 0.8,
          },
          "50%": {
            opacity: 1,
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "blob": "blob 20s ease-in-out infinite",
        "ultra-smooth": "ultra-smooth 12s ease-in-out infinite",
        "ultra-smooth-reverse": "ultra-smooth-reverse 14s ease-in-out infinite",
        "mega-morph": "mega-morph 15s ease-in-out infinite",
        "mega-morph-reverse": "mega-morph-reverse 18s ease-in-out infinite",
        "float-ultra": "float-ultra 6s ease-in-out infinite",
        "float-particle": "float-particle 4s ease-in-out infinite",
        "float-particle-slow": "float-particle-slow 8s ease-in-out infinite",
        "text-glow": "text-glow 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}