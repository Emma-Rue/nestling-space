import { pageMetadata, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Events, Talks & Webinars",
  description:
    "Online parenting workshops, the Wellness Blueprint WhatsApp series and talks by Dr Mugabe on family mental health and faith. Register or join.",
  path: "/events",
  image: "/Images/flyers/family-life-day-dr-mugabe.webp",
});

// Only talks with a confirmed date on their flyer.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "ZAAM Day: Bloom Where You Are Planted",
  startDate: "2026-11-28",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: "Damofalls West SDA Church",
    address: { "@type": "PostalAddress", addressCountry: "ZW" },
  },
  image: `${SITE_URL}/Images/flyers/zaam-day-dr-mugabe.webp`,
  description:
    "A Sabbath of hope, compassion and care for Zimbabwe Adventist AIDS Ministries Day, with guest speaker Dr Mugabe.",
  performer: { "@type": "Person", name: "Dr Mugabe" },
  isAccessibleForFree: true,
  url: `${SITE_URL}/events#zaam-day`,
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
