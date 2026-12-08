import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Policies, Terms & Privacy",
  description:
    "How The Nestling Space protects your data, handles payments and bookings, and manages cancellations and refunds for sessions and events.",
  path: "/legal",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
