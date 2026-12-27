import { profile } from "@/data/profile";
import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "@fontsource-variable/newsreader/index.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: `${profile.name} | Long-Horizon Multimodal Agents`,
  description: `${profile.name} (孙哲伦), ${profile.title} at ${profile.affiliation}. ${profile.bio}`,
  keywords: [
    profile.name, "孙哲伦", "Tsinghua University", "multimodal agents",
    "scientific workflows", "remote sensing", "agent evaluation",
  ],
  authors: [{ name: profile.name }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
