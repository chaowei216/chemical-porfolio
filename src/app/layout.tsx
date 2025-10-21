import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hoang Khoi | Chemical Engineer",
  description:
    "Portfolio of Nguyen Vinh Hoang Khoi — Chemical Engineer passionate about sustainable materials and process design.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-sky-50 to-white text-gray-900 antialiased">
        <main className="mx-auto max-w-5xl px-6 py-12">{children}</main>
      </body>
    </html>
  );
}
