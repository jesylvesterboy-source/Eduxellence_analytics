import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "../globals.css";
import SiteFooter from "../components/SiteFooter";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

const META_PIXEL_ID = "5577477592316970";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://experts.eduxellence.org"),
  title: {
    default: "Eduxellence Experts | Freelance Data Analysts & Software Experts",
    template: "%s | Eduxellence Experts",
  },
  description:
    "Connect with verified data analysts, agronomists, and software development experts on the Eduxellence platform.",
  authors: [{ name: "Eduxellence Solutions", url: "https://experts.eduxellence.org" }],
  creator: "Eduxellence Solutions",
  publisher: "Eduxellence Solutions",
  alternates: {
    canonical: "https://experts.eduxellence.org",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://experts.eduxellence.org",
    title: "Eduxellence Experts",
    description:
      "Connect with verified data analysts and software development experts.",
    siteName: "Eduxellence Experts",
    images: [
      {
        url: "/Eduxellence.ico",
        width: 512,
        height: 512,
        alt: "Eduxellence Experts Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eduxellence Experts",
    description:
      "Connect with verified data analysts and software development experts.",
    images: ["/Eduxellence.ico"],
  },
  icons: {
    icon: "/Eduxellence.ico",
    apple: "/Eduxellence.ico",
    shortcut: "/Eduxellence.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#1C6EF2",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <Script id="meta-pixel-base" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
          <SiteFooter />
        </NextIntlClientProvider>
        <GoogleAnalytics gaId="G-LK5K617C8K" />
      </body>
    </html>
  );
}
