import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { COUPLE_NAME, WEDDING_CONFIG } from "@/config/wedding";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  preload: false, // hanya font cadangan, tidak perlu diunduh di awal
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

// Vercel mengisi VERCEL_PROJECT_PRODUCTION_URL otomatis. WhatsApp butuh URL
// gambar yang absolut, jadi domainnya diambil dari sini.
const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = `The Wedding of ${COUPLE_NAME}`;
const { description, thumbnail } = WEDDING_CONFIG.share;

export const metadata: Metadata = {
  metadataBase: new URL(
    productionUrl ? `https://${productionUrl}` : "http://localhost:3000",
  ),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "id_ID",
    siteName: title,
    images: [{ url: thumbnail, width: 1200, height: 630, alt: COUPLE_NAME }],
  },
  twitter: { card: "summary_large_image", title, description, images: [thumbnail] },
  // Halaman memuat alamat rumah & nomor rekening: jangan muncul di Google.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased selection:bg-sage selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
