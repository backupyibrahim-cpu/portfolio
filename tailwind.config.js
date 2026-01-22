/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0a0a0a",
                foreground: "#ededed",
                primary: {
                    DEFAULT: "#6d28d9", // Purple
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#27272a",
                    foreground: "#ffffff",
                },
                accent: {
                    DEFAULT: "#d946ef", // Pink
                    foreground: "#ffffff",
                },
                card: {
                    DEFAULT: "rgba(255, 255, 255, 0.05)",
                    foreground: "#ededed",
                }
            },
            animation: {
                "float": "float 6s ease-in-out infinite",
                "glow": "glow 2s ease-in-out infinite alternate",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                glow: {
                    "0%": { boxShadow: "0 0 5px rgba(109, 40, 217, 0.5)" },
                    "100%": { boxShadow: "0 0 20px rgba(109, 40, 217, 0.8), 0 0 10px rgba(217, 70, 239, 0.5)" },
                }
            }
        },
    },
    plugins: [],
}
