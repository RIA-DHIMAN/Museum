import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

import { ReactNode } from "react";

export const metadata = {
  title: "Museum",
  description: "18th Century Rural Life in Pennsylvania",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
