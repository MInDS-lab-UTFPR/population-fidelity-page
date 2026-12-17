import type { Metadata } from "next";
import {
  authors,
  keywords,
  paperTitle,
  siteUrl,
  summary,
  titleLead,
} from "@/content/paper";
import "./globals.css";

const favicon = `${process.env.GITHUB_PAGES === "true" ? siteUrl : "/"}favicon.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: paperTitle,
  description: summary,
  applicationName: titleLead,
  authors: authors.map(({ name }) => ({ name })),
  keywords,
  icons: {
    icon: favicon,
    shortcut: favicon,
    apple: favicon,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
