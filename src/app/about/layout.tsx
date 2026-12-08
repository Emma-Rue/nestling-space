import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Dr M. Mugabe, Counsellor in Harare",
  description:
    "Meet Dr M. Mugabe and The Nestling Space: faith-informed, culturally sensitive counselling for individuals, couples and families in Zimbabwe.",
  path: "/about",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
