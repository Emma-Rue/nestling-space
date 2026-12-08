import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: { absolute: "Contact The Nestling Space | Counselling, Harare" },
  description:
    "Call or WhatsApp +263 77 321 4886, email nestlingsafespace@gmail.com, or send a message to ask about counselling, talks and workshops.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
