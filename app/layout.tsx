import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import { connection } from "next/server";
import "./globals.css";
import { StoreProvider } from "@/components/store";
import { todayISO } from "@/lib/mock-data";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "MC Athletic Performance",
  description: "Prototipo visual: entrenamiento y seguimiento personalizado",
};

export const viewport: Viewport = {
  themeColor: "#f7f7f5",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Se renderiza por petición: si no, "hoy" quedaría congelado en la fecha del build.
  await connection();
  return (
    <html
      lang="es"
      className={`${inter.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <StoreProvider today={todayISO()}>{children}</StoreProvider>
      </body>
    </html>
  );
}
