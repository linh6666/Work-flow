import type { Metadata } from "next";
import { Noto_Serif, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { NotificationContainer } from "../common/extension/NotificationExtension";

const nunito = Nunito_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-nunito",
  display: "swap",
});

// Font serif có hỗ trợ tiếng Việt (Georgia/Times mặc định không hiển thị đúng dấu như "ế")
const notoSerif = Noto_Serif({
  subsets: ["latin", "vietnamese"],
  variable: "--font-noto-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quản lý công việc MHV",
  description: "Hệ thống quản lý công việc cho MHV.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${nunito.variable} ${notoSerif.variable} ${nunito.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <NotificationContainer />
      </body>
    </html>
  );
}
