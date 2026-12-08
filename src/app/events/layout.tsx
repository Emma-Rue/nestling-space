import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Events, Talks & Webinars",
  description:
    "Workshops, webinars and talks by Dr Mugabe on family mental health, marriage, parenting and emotional wellbeing. See upcoming and past events.",
  path: "/events",
  image: "/Images/flyers/family-life-day-dr-mugabe.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
