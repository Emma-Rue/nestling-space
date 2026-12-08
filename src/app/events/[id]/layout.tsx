import type { Metadata } from "next";
import { client } from "@/lib/sanity";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  let event: { title?: string } | null = null;
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    try {
      event = await client.fetch(`*[_type == "event" && _id == $id][0]{ title }`, { id });
    } catch {
      event = null;
    }
  }
  return pageMetadata({
    title: event?.title ?? "Event",
    description:
      "Event details and tickets for workshops, webinars and talks by Dr Mugabe and The Nestling Space.",
    path: `/events/${encodeURIComponent(id)}`,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
