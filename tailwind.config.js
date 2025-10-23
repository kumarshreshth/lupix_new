/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        unbounded: ["Unbounded", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(calc(-50% - 40px))" },
        },
        marquee_brand: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(calc(-50% - 1px))" },
        },
        spin: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        bounce: {
          "0%": { opacity: "1", transform: "translateY(0px)" },
          "25%": { opacity: "1", transform: "translateY(20px)" },
          "50%": { opacity: "1", transform: "translateY(0px)" },
          "75%": { opacity: "1", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },
        upwards: {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(calc(-50% - 1rem))" },
        },
        fallIn: {
          "0%": {
            transform:
              "translateY(-200%) rotate(var(--rotate, 0deg)) translate(var(--tx, 0), var(--ty, 0))",
            opacity: "0",
          },
          "25%": {
            transform:
              "translateY(20%) rotate(var(--rotate, 0deg)) translate(var(--tx, 0), var(--ty, 0))",
            opacity: "1",
          },
          "50%": {
            transform:
              "translateY(-40%) rotate(var(--rotate, 0deg)) translate(var(--tx, 0), var(--ty, 0))",
            opacity: "1",
          },
          "100%": {
            transform:
              "translateY(0%) rotate(var(--rotate, 0deg)) translate(var(--tx, 0), var(--ty, 0))",
          },
        },
      },
      animation: {
        marquee: "marquee 100s linear infinite",
        marquee_brand: "marquee_brand 20s linear infinite",
        spin: "spin 15s linear infinite",
        bounce: "bounce 10s ease-in-out infinite",
        upwards: "upwards 25s linear infinite",
        fallIn: "fallIn 1.5s linear forwards",
      },
      backgroundImage: {
        "side-to-center":
          "linear-gradient(to right, black 0%, orange 50%, black 100%)",
      },
    },
  },
  plugins: [],
};
