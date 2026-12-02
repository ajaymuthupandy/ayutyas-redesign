import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayutyas | Holistic Healing Home in Sukawati, Bali",
  description: "Tarot, yoga, sound healing and light therapy in an intimate holistic healing home near Ubud, Bali.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
