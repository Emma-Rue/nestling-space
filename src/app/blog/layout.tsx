import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Mental Health Blog",
  description:
    "Reflections, mental health insights and updates from Dr Mugabe and The Nestling Space on relationships, family life and emotional healing.",
  path: "/blog",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
