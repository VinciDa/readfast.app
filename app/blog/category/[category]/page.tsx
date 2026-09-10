import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogJsonLd from "@/components/blog/BlogJsonLd";
import TrackedNavLink from "@/components/TrackedNavLink";
import { buildCategoryBreadcrumbJsonLd } from "@/lib/blog-jsonld";
import {
  BLOG_CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  formatPostDate,
  getPostsByCategory,
  isBlogCategory,
  type BlogCategory,
} from "@/lib/blog-posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((category) => ({ category }));
}

type PageProps = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category: raw } = await params;
  if (!isBlogCategory(raw)) {
    return { title: "Category not found" };
  }
  const category = raw as BlogCategory;
  const label = CATEGORY_LABELS[category];
  const description = CATEGORY_DESCRIPTIONS[category];
  const title = `${label} Articles | ReadFast Blog`;

  return {
    title,
    description,
    metadataBase: new URL("https://readfast.app"),
    alternates: {
      canonical: `/blog/category/${category}/`,
    },
    openGraph: {
      title,
      description,
      url: `https://readfast.app/blog/category/${category}/`,
      siteName: "ReadFast",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${label} — ReadFast Blog`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function BlogCategoryPage({ params }: PageProps) {
  const { category: raw } = await params;
  if (!isBlogCategory(raw)) {
    notFound();
  }
  const category = raw as BlogCategory;
  const label = CATEGORY_LABELS[category];
  const description = CATEGORY_DESCRIPTIONS[category];
  const categoryPosts = getPostsByCategory(category);
  const href = `/blog/category/${category}/`;

  return (
    <>
      <BlogJsonLd data={[buildCategoryBreadcrumbJsonLd(label, href)]} />
      <main className="pt-32 pb-24">
        <section className="blog-index mx-auto px-5">
          <p className="blog-kicker">
            <Link href="/blog/">Blog</Link>
            <span aria-hidden="true"> / </span>
            <span>{label}</span>
          </p>
          <h1 className="blog-index-title">{label}</h1>
          <p className="blog-category-intro">{description}</p>

          <nav className="blog-category-nav" aria-label="Blog categories">
            {BLOG_CATEGORIES.map((entry) => (
              <Link
                key={entry}
                href={`/blog/category/${entry}/`}
                className={
                  entry === category
                    ? "blog-category-chip is-active"
                    : "blog-category-chip"
                }
              >
                {CATEGORY_LABELS[entry]}
              </Link>
            ))}
          </nav>

          {categoryPosts.length === 0 ? (
            <p className="blog-category-empty">
              No articles in this category yet.{" "}
              <Link href="/blog/">Browse all posts</Link>.
            </p>
          ) : (
            <ul className="blog-post-list">
              {categoryPosts.map((post) => (
                <li key={post.href}>
                  <TrackedNavLink
                    href={post.href}
                    target={post.slug}
                    source="blog_category"
                  >
                    <h2>{post.title}</h2>
                    <p>{post.description}</p>
                    <p className="blog-meta">
                      <time dateTime={post.date}>
                        {formatPostDate(post.date)}
                      </time>
                      <span aria-hidden="true"> · </span>
                      <span>{post.readingMinutes} min read</span>
                    </p>
                  </TrackedNavLink>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
