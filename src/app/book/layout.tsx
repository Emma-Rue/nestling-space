import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Book a Counselling Session",
  description:
    "Book individual, couple, family or online counselling with The Nestling Space. Choose a time online or book on WhatsApp at +263 77 321 4886.",
  path: "/book",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
