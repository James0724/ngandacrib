import localFont from "next/font/local";

const candara = localFont({
  src: [
    {
      path: "./Candara.woff2",
      style: "normal",
    },
  ],
  display: "swap",
  fallback: ["sans-serif"],
  preload: true,
  variable: "--font-candara",
});
const author = localFont({
  src: [
    {
      path: "./Author-Variable.woff2",
      style: "normal",
    },
  ],
  display: "swap",
  fallback: ["sans-serif"],
  preload: true,
  variable: "--font-author",
});
const montbook = localFont({
  src: [
    {
      path: "./Montbook.woff2",
      style: "normal",
    },
  ],
  display: "swap",
  fallback: ["sans-serif"],
  preload: true,
  variable: "--font-montbook",
});

export { candara, author, montbook };
