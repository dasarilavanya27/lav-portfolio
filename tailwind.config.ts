import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: ["class"],
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
                ifm: {
                    background: "var(--ifm-background-color)",
                    footer: "var(--ifm-footer-background-color)",
                    navbar: "var(--ifm-navbar-background-color)",
                    primary: {
                        DEFAULT: "var(--ifm-color-primary)",
                        dark: "var(--ifm-color-primary-dark)",
                        darker: "var(--ifm-color-primary-darker)",
                        darkest: "var(--ifm-color-primary-darkest)",
                        light: "var(--ifm-color-primary-light)",
                        lighter: "var(--ifm-color-primary-lighter)",
                        lightest: "var(--ifm-color-primary-lightest)",
                    },
                    highlight: {
                        bg: "var(--highlight-bg)",
                        text: "var(--highlight-text)",
                    }
                },
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				card: {
					DEFAULT: "hsl(var(--card))",
					foreground: "hsl(var(--card-foreground))",
				},
				popover: {
					DEFAULT: "hsl(var(--popover))",
					foreground: "hsl(var(--popover-foreground))",
				},
				primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))"
                },
				secondary: {
					DEFAULT: "hsl(var(--secondary))",
					foreground: "hsl(var(--secondary-foreground))",
				},
				muted: {
					DEFAULT: "hsl(var(--muted))",
					foreground: "hsl(var(--muted-foreground))",
				},
				accent: {
					DEFAULT: "var(--ifm-color-primary)",
					hover: "var(--ifm-color-primary-dark)",
				},
				destructive: {
					DEFAULT: "hsl(var(--destructive))",
					foreground: "hsl(var(--destructive-foreground))",
				},
				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
            fontFamily: {
                sans: ["var(--ifm-font-family-base)", "sans-serif"],
                mono: ["var(--ifm-font-family-monospace)", "monospace"],
            },
            animation: {
                'blob': 'blob 7s infinite',
                'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
            },
            keyframes: {
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
		},
	},
	plugins: [require("tailwindcss-animate")],
};
export default config;
