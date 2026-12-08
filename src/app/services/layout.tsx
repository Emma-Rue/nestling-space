import { pageMetadata, SITE_URL } from "@/lib/site";
import { sessionPrices } from "@/lib/prices";

export const metadata = pageMetadata({
  title: "Counselling Services & Prices, Zimbabwe",
  description:
    "Individual, couple, family, premarital and online counselling from $20 to $70. First 30-minute personality discovery session free. Home visits available.",
  path: "/services",
});

const toPrice = (v: string) => (v === "Free" ? "0" : v.replace(/[^0-9.]/g, ""));

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Counselling & therapy prices",
  url: `${SITE_URL}/services#prices`,
  provider: { "@id": `${SITE_URL}/#business` },
  itemListElement: sessionPrices.map((row) => ({
    "@type": "Offer",
    priceCurrency: "USD",
    price: toPrice(row.inPerson),
    itemOffered: { "@type": "Service", name: row.service },
  })),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
