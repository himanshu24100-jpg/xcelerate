import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        display: ["Cormorant Garamond", "Georgia", "Times New Roman", "serif"],
        grotesk: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
        /* Golden Ratio type scale: body(16) × 1.618^n */
        "display-hero": ["clamp(4rem, 10vw, 8.5rem)", { lineHeight: "0.9", letterSpacing: "-0.05em" }],
        "display-xl": ["clamp(3rem, 7vw, 6rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(2.2rem, 5vw, 4.2rem)", { lineHeight: "0.95", letterSpacing: "-0.035em" }],
        "display-md": ["clamp(1.6rem, 3.5vw, 2.6rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
      },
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
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        status: {
          compliant: "hsl(var(--status-compliant))",
          "compliant-bg": "hsl(var(--status-compliant-bg))",
          "compliant-subtle": "hsl(var(--status-compliant-subtle))",
          warning: "hsl(var(--status-warning))",
          "warning-bg": "hsl(var(--status-warning-bg))",
          "warning-subtle": "hsl(var(--status-warning-subtle))",
          violation: "hsl(var(--status-violation))",
          "violation-bg": "hsl(var(--status-violation-bg))",
          "violation-subtle": "hsl(var(--status-violation-subtle))",
        },
        navy: {
          DEFAULT: "hsl(var(--navy))",
          light: "hsl(var(--navy-light))",
          muted: "hsl(var(--navy-muted))",
        },
        hero: {
          DEFAULT: "hsl(var(--hero-bg))",
          foreground: "hsl(var(--hero-foreground))",
          muted: "hsl(var(--hero-muted))",
          border: "hsl(var(--hero-border))",
          surface: "hsl(var(--hero-surface))",
        },
        landing: {
          base: "hsl(var(--landing-base))",
          surface: "hsl(var(--landing-surface))",
          "surface-2": "hsl(var(--landing-surface-2))",
          "surface-3": "hsl(var(--landing-surface-3))",
          border: "hsl(var(--landing-border))",
          text: "hsl(var(--landing-text))",
          "text-muted": "hsl(var(--landing-text-muted))",
          "text-dim": "hsl(var(--landing-text-dim))",
        },
        aurora: {
          green: "hsl(var(--aurora-green))",
          cyan: "hsl(var(--aurora-cyan))",
        },
        lime: {
          DEFAULT: "hsl(var(--cyber-lime))",
          dim: "hsl(var(--cyber-lime-dim))",
        },
        violet: {
          DEFAULT: "hsl(var(--electric-violet))",
          dim: "hsl(var(--electric-violet-dim))",
        },
        chart: {
          compliant: "hsl(var(--chart-compliant))",
          warning: "hsl(var(--chart-warning))",
          violation: "hsl(var(--chart-violation))",
          neutral: "hsl(var(--chart-neutral))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        "card": "0 1px 3px 0 rgba(0, 0, 0, 0.03), 0 1px 2px -1px rgba(0, 0, 0, 0.03)",
        "card-hover": "0 4px 12px -2px rgba(0, 0, 0, 0.06), 0 2px 4px -2px rgba(0, 0, 0, 0.03)",
        "panel": "0 8px 30px -10px rgba(0, 0, 0, 0.10)",
        "elevated": "0 12px 40px -12px rgba(0, 0, 0, 0.12)",
        "brutal": "8px 8px 0px rgba(0, 255, 135, 0.12)",
        "brutal-cyan": "8px 8px 0px rgba(96, 239, 255, 0.12)",
        "glow-aurora": "0 0 30px rgba(0, 255, 135, 0.15), 0 0 60px rgba(96, 239, 255, 0.08)",
        "glow-aurora-strong": "0 0 40px rgba(0, 255, 135, 0.25), 0 0 80px rgba(96, 239, 255, 0.12), 0 0 120px rgba(0, 255, 135, 0.05)",
        "glow-lime": "0 0 30px hsl(82 100% 55% / 0.2), 0 0 60px hsl(82 100% 55% / 0.05)",
        "glow-violet": "0 0 30px hsl(270 100% 65% / 0.2), 0 0 60px hsl(270 100% 65% / 0.05)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { opacity: "0", transform: "translateX(16px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-up": {
          from: { opacity: "0", transform: "scale(0.92)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "gradient-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out forwards",
        "slide-in-right": "slide-in-right 0.25s ease-out forwards",
        "slide-up": "slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scale-up": "scale-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "gradient-flow": "gradient-flow 4s ease infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;