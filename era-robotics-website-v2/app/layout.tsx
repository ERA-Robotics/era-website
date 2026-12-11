import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { ogImage, organizationJsonLd } from "@/components/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://erarobotics.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "ERA Robotics | Commercial Robotics & Physical AI",
    template: "%s | ERA Robotics",
  },

  description:
    "ERA Robotics deploys commercial robotic systems across Australia and New Zealand while developing the next generation of Physical AI.",

  applicationName: "ERA Robotics",

  authors: [
    {
      name: "ERA Robotics",
      url: siteUrl,
    },
  ],

  creator: "ERA Robotics",
  publisher: "ERA Robotics",

  keywords: [
    "commercial robotics",
    "enterprise robotics",
    "Physical AI",
    "autonomous cleaning robots",
    "service robots",
    "warehouse robotics",
    "robotics integration",
    "Australia",
    "New Zealand",
  ],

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

  openGraph: {
    title: "ERA Robotics | Commercial Robotics & Physical AI",
    description: "Engineering intelligence for the physical world.",
    url: siteUrl,
    siteName: "ERA Robotics",
    locale: "en_AU",
    type: "website",
    images: [ogImage],
  },

  twitter: {
    card: "summary_large_image",
    title: "ERA Robotics | Commercial Robotics & Physical AI",
    description: "Engineering intelligence for the physical world.",
    images: [ogImage.url],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={inter.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PK53BJ8W');`,
          }}
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-GBV2P1XP8P"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-GBV2P1XP8P');
            `,
          }}
        />
      </head>
      <body className="site-body">
        <JsonLd data={organizationJsonLd} />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PK53BJ8W"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
