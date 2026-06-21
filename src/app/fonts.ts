import localFont from "next/font/local";

export const danaFont = localFont({
  src: [
    {
      path: "../assets/fonts/Dana-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/DanaFaNum-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/DanaFaNum-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../assets/fonts/DanaFaNum-Heavy.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-dana",
});
