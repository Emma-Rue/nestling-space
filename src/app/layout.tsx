import type { Metadata } from "next";
import "./globals.css";
import SiteChrome from "./components/SiteChrome";
import PageLoader from "./components/PageLoader";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const description =
  "Counselling, therapy and coaching for individuals, couples and families in Harare, Zimbabwe. Book with Dr M. Mugabe in person, at home or online.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Nestling Space | Counselling & Therapy in Harare",
    template: `%s | ${SITE_NAME}`,
  },
  description,
  alternates: { canonical: "/" },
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
    type: "website",
    siteName: SITE_NAME,
    locale: "en_ZW",
    url: "/",
    title: "The Nestling Space | Counselling & Therapy in Harare",
    description,
    images: [{ url: OG_IMAGE, width: 853, height: 1280 }],
  },
  twitter: { card: "summary_large_image" },
};

// Only facts shown on the site and its flyer.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  slogan: "Your Mind. Your Health.",
  url: SITE_URL,
  logo: `${SITE_URL}/Images/new/logo.png`,
  image: `${SITE_URL}${OG_IMAGE}`,
  description,
  telephone: "+263773214886",
  email: "nestlingsafespace@gmail.com",
  founder: { "@type": "Person", name: "Dr M. Mugabe" },
  address: { "@type": "PostalAddress", addressLocality: "Harare", addressCountry: "ZW" },
  areaServed: { "@type": "Country", name: "Zimbabwe" },
  priceRange: "$20–$70",
  currenciesAccepted: "USD",
  sameAs: [
    "https://www.instagram.com/nestling_safe_space",
    "https://www.facebook.com/profile.php?id=61580743690158",
    "https://www.youtube.com/@nestlingspace",
  ],
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+263773214886", contactType: "customer service" },
    { "@type": "ContactPoint", telephone: "+263717267093", contactType: "customer service" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton+SC&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <PageLoader />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
