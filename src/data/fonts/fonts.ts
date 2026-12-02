import localFont from "next/font/local";

export const monad = localFont({
  src: [
    {
      path: "../../../public/fonts/Monad.woff2",
    },
  ],
  variable: "--font-monad",
});

export const poppins = localFont({
  src: [
    {
      path: "../../../public/fonts/Poppins-Regular.ttf",
    },
  ],
  variable: "--font-poppins",
});