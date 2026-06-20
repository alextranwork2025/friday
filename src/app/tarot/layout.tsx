import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { TarotHeader } from "@/components/tarot/layout/tarot-header";
import { TarotFooter } from "@/components/tarot/layout/tarot-footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Friday Tarot | Tarot học thuật và thực hành phản tư",
    template: "%s | Friday Tarot"
  },
  description: "Khám phá Tarot qua biểu tượng, đối thoại và phản tư. Tìm hiểu kiến thức Tarot học thuật và đặt lịch trải bài cá nhân trong không gian riêng tư, tôn trọng.",
  openGraph: {
    title: "Friday Tarot | Tarot học thuật và thực hành phản tư",
    description: "Khám phá Tarot qua biểu tượng, đối thoại và phản tư. Tìm hiểu kiến thức Tarot học thuật và đặt lịch trải bài cá nhân trong không gian riêng tư, tôn trọng.",
    url: "https://friday-portfolio.vercel.app/tarot",
    siteName: "Friday Tarot",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Friday Tarot | Tarot học thuật và thực hành phản tư",
    description: "Khám phá Tarot qua biểu tượng, đối thoại và phản tư. Tìm hiểu kiến thức Tarot học thuật và đặt lịch trải bài cá nhân trong không gian riêng tư, tôn trọng.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function TarotLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`tarot-theme ${cormorant.variable} ${inter.variable} min-h-screen flex flex-col bg-tarot-background text-tarot-text font-inter antialiased`}>
      <TarotHeader />
      <main className="flex-1 flex flex-col">{children}</main>
      <TarotFooter />
    </div>
  );
}
