import { ReactNode } from "react";
import "../styles/globals.css";
import Providers from "./Providers";
import { Metadata } from "next";
import { danaFont } from "./fonts";

import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

export const metadata: Metadata = {
  title: "HiDigiMenu",
  description:
    "HiDigiMenu، اپلیکیشن منوی دیجیتال برای رستوران‌ها و کافی‌شاپ‌ها، با تجربه کاربری آسان و سفارش آنلاین سریع",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="fn" dir="rtl" className={danaFont.variable}>
      <body>
        <Providers>
          {children}
          <ToastContainer
            position="top-right"
            autoClose={2000}
            theme="light"
          />
        </Providers>
      </body>
    </html>
  );
}
