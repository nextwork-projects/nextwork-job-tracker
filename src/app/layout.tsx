import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TRACKER/ — Job Application Tracker",
  description: "Track and manage your job applications",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=archivo@900,800,700,600,500,400&f[]=jet-brains-mono@700,500,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
