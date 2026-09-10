import type { Metadata } from "next";
import BlogIndexClient from "@/components/blog/BlogIndexClient";
import { posts } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "ReadFast Blog | Speed Reading, Focus, and Comprehension",
  description:
    "Explore ReadFast blog posts on speed reading, comprehension, ADHD focus, reading benchmarks, and practical techniques to improve your reading habits.",
  metadataBase: new URL("https://readfast.app"),
  alternates: {
    canonical: "/blog/",
    types: {
      "application/rss+xml": "https://readfast.app/feed.xml",
    },
  },
  openGraph: {
    title: "ReadFast Blog | Speed Reading, Focus, and Comprehension",
    description:
      "Practical guides on speed reading, comprehension, ADHD focus tools, and reading benchmarks — written to help you finish more of what matters.",
    url: "https://readfast.app/blog/",
    siteName: "ReadFast",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ReadFast Blog",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReadFast Blog | Speed Reading, Focus, and Comprehension",
    description:
      "Guides on speed reading, comprehension, ADHD focus, and reading benchmarks from ReadFast.",
    images: ["/og-image.png"],
  },
};

export default function BlogIndexPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="pt-32 pb-24">
      <section className="blog-index mx-auto px-5">
        <p className="blog-kicker">ReadFast Blog</p>
        <h1 className="blog-index-title">Reading Insights</h1>
        <BlogIndexClient posts={sorted} />
      </section>
    </main>
  );
}
