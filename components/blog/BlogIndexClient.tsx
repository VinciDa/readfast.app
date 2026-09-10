"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import TrackedNavLink from "@/components/TrackedNavLink";
import {
  BLOG_CATEGORIES,
  CATEGORY_LABELS,
  formatPostDate,
  type BlogCategory,
  type BlogPost,
} from "@/lib/blog-posts";

type BlogIndexClientProps = {
  posts: BlogPost[];
};

export default function BlogIndexClient({ posts }: BlogIndexClientProps) {
  const [active, setActive] = useState<BlogCategory | "all">("all");

  const filtered = useMemo(() => {
    if (active === "all") return posts;
    return posts.filter((post) => post.category === active);
  }, [active, posts]);

  return (
    <>
      <nav className="blog-category-nav" aria-label="Filter by category">
        <button
          type="button"
          className={
            active === "all"
              ? "blog-category-chip is-active"
              : "blog-category-chip"
          }
          onClick={() => setActive("all")}
          aria-pressed={active === "all"}
        >
          All
        </button>
        {BLOG_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={
              active === category
                ? "blog-category-chip is-active"
                : "blog-category-chip"
            }
            onClick={() => setActive(category)}
            aria-pressed={active === category}
          >
            {CATEGORY_LABELS[category]}
          </button>
        ))}
      </nav>

      <ul className="blog-post-list">
        {filtered.map((post) => (
          <li key={post.href}>
            <Link
              href={`/blog/category/${post.category}/`}
              className="blog-category-badge"
            >
              {CATEGORY_LABELS[post.category]}
            </Link>
            <TrackedNavLink
              href={post.href}
              target={post.slug}
              source="blog_index"
            >
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <p className="blog-meta">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true"> · </span>
                <span>{post.readingMinutes} min read</span>
              </p>
            </TrackedNavLink>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <p className="blog-category-empty">
          No posts in this category.{" "}
          <button
            type="button"
            className="blog-text-button"
            onClick={() => setActive("all")}
          >
            Show all posts
          </button>
          .
        </p>
      ) : null}
    </>
  );
}
