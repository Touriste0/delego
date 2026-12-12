import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Delego",
  description: "Ton agent IA gère tes réseaux sociaux.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
