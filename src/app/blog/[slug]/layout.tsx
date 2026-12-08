import type { Metadata } from "next";
import { client } from "@/lib/sanity";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = `/blog/${encodeURIComponent(slug)}`;
  let post: { title?: string; excerpt?: string } | null = null;
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    try {
      post = await client.fetch(
        `*[_type == "post" && slug.current == $slug][0]{ title, excerpt }`,
        { slug }
      );
    } catch {
      post = null;
    }
  }
  return pageMetadata({
    title: post?.title ?? "Blog",
    description:
      post?.excerpt?.slice(0, 155) ??
      "Mental health insights and updates from Dr Mugabe and The Nestling Space.",
    path,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
