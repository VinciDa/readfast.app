import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import ArticleShell, { ArticleCta, InlineCallout } from "@/components/blog/ArticleShell";
import BlogJsonLd from "@/components/blog/BlogJsonLd";
import { getPost } from "@/lib/blog-posts";
import {
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildHowToJsonLd,
} from "@/lib/blog-jsonld";

const post = getPost("speed-reading-for-lawyers");

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  metadataBase: new URL("https://readfast.app"),
  alternates: {
    canonical: "/blog/speed-reading-for-lawyers/",
  },
  keywords: post.keywords,
  openGraph: {
    title: post.title,
    description: post.description,
    url: "https://readfast.app/blog/speed-reading-for-lawyers",
    siteName: "ReadFast",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Speed Reading for Lawyers — ReadFast Blog",
      },
    ],
    locale: "en_US",
    type: "article",
    publishedTime: post.date,
  },
  twitter: {
    card: "summary_large_image",
    title: post.title,
    description: post.description,
    images: ["/og-image.png"],
  },
};

const faqs = [
  {
    question: "Can lawyers safely speed-read contracts?",
    answer:
      "Not in one reckless pass. Contracts demand deep-read on defined terms, obligations, indemnities, and carve-outs. Speed techniques belong in triage — identifying which sections need slow annotation — and in first-pass coverage of familiar boilerplate you have seen fifty times, not in skipping load-bearing clauses.",
  },
  {
    question: "What should lawyers speed-read vs deep-read?",
    answer:
      "Speed-read or skim: procedural history you already know, repetitive recitals, background sections in briefs, index and table of authorities for orientation. Deep-read: operative language, facts disputed at trial, standards of review, numerical exhibits, and anything that will appear in a memo or oral argument.",
  },
  {
    question: "Does RSVP work for legal PDFs?",
    answer:
      "RSVP works well for linear narrative sections — opinions, letter memos, narrative portions of briefs. It is a poor fit for footnote-heavy pages, comparison tables, and contracts where layout signals hierarchy. Many lawyers use paced reading on extracted sections after structure-mapping the full PDF.",
  },
  {
    question: "How do I read briefs faster without missing issues?",
    answer:
      "Structure-map first: table of contents, summary of argument, headings, conclusion. Sample first sentences of each section. Mark issue statements and relief requested. Only then choose speed for background and deep-read for argument/analysis — the same triage logic as professional reading at work.",
  },
  {
    question: "Will speed reading hurt billable accuracy?",
    answer:
      "Careless speed will. Trained triage plus comprehension checks will not — it reallocates time from boilerplate to analysis. Track errors on a sample stack: if missed issues rise, you went too fast on the wrong sections. Accuracy is the guardrail; WPM is not the goal.",
  },
];

const toc = [
  { id: "legal-volume", label: "Why legal reading is different" },
  { id: "accuracy-first", label: "Accuracy first, always" },
  { id: "triage-briefs", label: "Triage for briefs and opinions" },
  { id: "contracts", label: "Contracts and agreements" },
  { id: "pdf-workflow", label: "A PDF workflow that scales" },
  { id: "paced-sections", label: "When paced reading helps" },
  { id: "faq", label: "FAQ" },
];

const howToSteps = [
  {
    name: "Structure-map the document",
    text: "Scan the table of contents, summary of argument, headings, and conclusion before committing to a full pass. Identify where issues, standards, and relief live.",
  },
  {
    name: "Separate boilerplate from operative text",
    text: "Mark recitals, background, and familiar procedural history as skim candidates. Flag defined terms, obligations, and disputed facts for deep-read.",
  },
  {
    name: "Choose triage speed by section",
    text: "Apply skim, efficient speed-read, or deep-read per section — not one gear for the entire PDF.",
  },
  {
    name: "Run paced passes on linear sections",
    text: "For narrative portions you must finish with focus, use RSVP or a visual pacer on extracted text after mapping.",
  },
  {
    name: "Verify with issue checklist",
    text: "Close with a short checklist: parties, claims, standard, holding, relief, and open questions. If you cannot fill it, slow down on the gap.",
  },
];

export default function SpeedReadingForLawyersPage() {
  return (
    <>
      <BlogJsonLd
        data={[
          buildBlogPostingJsonLd(post),
          buildFaqPageJsonLd(faqs),
          buildBreadcrumbJsonLd(post),
          buildHowToJsonLd(
            "How lawyers can read briefs and contracts faster without missing issues",
            "Structure-map legal documents, triage boilerplate from operative language, and use paced reading on linear sections while protecting accuracy on load-bearing clauses.",
            howToSteps,
          ),
        ]}
      />
      <ArticleShell
        post={post}
        toc={toc}
        lede="Legal practice runs on reading volume — briefs, contracts, discovery, memos — but billable hours punish both slowness and sloppiness. The workable path is triage: fast where the text is familiar, slow where a comma moves money."
        cta={
          <ArticleCta
            title="Import the PDF stack on your phone"
            primaryHref="/"
            primaryLabel="Download ReadFast for PDFs"
            secondaryHref="/reading-speed-test"
            secondaryLabel="Test Your Reading Speed"
          >
            <p>
              ReadFast imports PDFs for paced reading on iOS and Android — useful
              for narrative sections after you structure-map the full document.
              Pair with deep-read on operative clauses; speed is a tool, not a
              substitute for judgment.
            </p>
          </ArticleCta>
        }
      >
        <p>
          Associates do not drown because they lack intelligence. They drown
          because a single matter can ship hundreds of pages overnight — and
          the culture rewards both thoroughness and speed, often in the same
          breath. Speed reading marketed to lawyers sometimes ignores that
          tension entirely, promising 1,000 WPM on material where one missed
          defined term becomes malpractice-adjacent.
        </p>
        <p>
          This guide is narrower and more honest: how to move through briefs
          and contracts faster <em>without</em> treating every page like a
          race. The same professional reading system in{" "}
          <Link href="/blog/how-to-read-faster-at-work">
            how to read faster at work
          </Link>{" "}
          applies here — structure-map, triage, then choose a gear — with
          legal-specific guardrails.
        </p>

        <aside className="blog-answer-capsule">
          <p className="blog-answer-capsule-label">Direct answer</p>
          <p>
            Lawyers should not speed-read everything — accuracy on operative
            language comes first. Structure-map briefs and contracts, skim
            boilerplate, deep-read defined terms and disputed facts, and use
            paced reading only on linear sections after triage. PDF import plus
            RSVP helps finish narrative blocks without sacrificing clause-level
            review where it matters.
          </p>
        </aside>

        <h2 id="legal-volume">Why legal reading is different</h2>
        <p>
          Legal text is written for precision, dispute, and record — not for
          your convenience. Briefs argue; contracts allocate risk; opinions
          embed holdings inside procedural history. A paragraph that looks like
          filler may establish waiver. A defined term on page two controls page
          forty.
        </p>
        <p>
          That is why generic speed-reading hype fails in law. The question is
          not &ldquo;how fast can I move my eyes?&rdquo; but &ldquo;where does
          an extra minute prevent an expensive miss?&rdquo; Volume still matters:
          discovery review, news stacks, and opposing briefs arrive on
          deadlines. Triage is how you protect depth for the pages that deserve
          it.
        </p>
        <p>
          Think in modes —{" "}
          <Link href="/blog/skimming-vs-speed-reading-vs-deep-reading">
            skimming vs speed reading vs deep reading
          </Link>{" "}
          — not one default pace. Most legal stacks mix all three in a single
          sitting.
        </p>

        <h2 id="accuracy-first">Accuracy first, always</h2>
        <p>
          Before any technique, install a non-negotiable rule:{" "}
          <strong>comprehension checks on load-bearing text</strong>. After
          each operative section, you should be able to state parties,
          obligation, trigger, and remedy in plain language. If you cannot,
          you were in the wrong gear.
        </p>
        <p>
          Error patterns to watch:
        </p>
        <ul>
          <li>
            Confusing recitals with operative clauses in contracts.
          </li>
          <li>
            Skimming argument headers without reading the standard applied.
          </li>
          <li>
            Treating footnotes as optional when they carry the actual holding.
          </li>
          <li>
            Speeding through exhibits referenced in the body without opening
            them.
          </li>
        </ul>
        <p>
          Track misses on a sample week. If issue-spotting drops, reduce WPM
          or narrow where speed applies. Billable efficiency that creates
          rework is not efficiency.
        </p>

        <h2 id="triage-briefs">Triage for briefs and opinions</h2>
        <p>
          Briefs and judicial opinions reward structure-mapping before
          line-by-line reading:
        </p>
        <ol>
          <li>
            <strong>Table of contents / headings</strong> — issue count and
            order of battle.
          </li>
          <li>
            <strong>Summary of argument or syllabus</strong> — claimed
            holding and relief.
          </li>
          <li>
            <strong>Introduction and conclusion</strong> — framing and ask.
          </li>
          <li>
            <strong>First sentences under each heading</strong> — topic
            sentences usually carry the claim.
          </li>
        </ol>
        <p>
          Background and procedural history often skim after the map is
          built — especially in recurring motion types you have read dozens
          of times. Argument sections get deep-read or efficient speed-read
          depending on stakes. Citations to record get flagged for follow-up,
          not swallowed at 400 WPM.
        </p>
        <p>
          Student-oriented PDF tactics in{" "}
          <Link href="/blog/how-to-read-pdfs-faster-students">
            how to read PDFs faster
          </Link>{" "}
          transfer surprisingly well to associate workflows: preview, pace,
          recall — with higher stakes on the recall step.
        </p>

        <InlineCallout
          title="Pace the narrative, annotate the operative"
          utmContent="blog_speed-reading-for-lawyers"
          toolHref="/"
          toolLabel="Download ReadFast"
        >
          <p>
            Import a brief PDF, structure-map on the full layout, then run
            paced reading on the facts and argument sections you flagged —
            not on defined-term tables or footnote deserts.
          </p>
        </InlineCallout>

        <h2 id="contracts">Contracts and agreements</h2>
        <p>
          Contracts punish speed-reading more than briefs. Operative language
          hides in defined terms, schedules, and capitalized sentences easy to
          mistake for boilerplate. A workable contract pass:
        </p>
        <ul>
          <li>
            <strong>First pass — map:</strong> parties, term, payment,
            termination, liability cap, indemnity, governing law. Ten minutes
            of headings and defined-term index.
          </li>
          <li>
            <strong>Second pass — deep:</strong> those sections only, with
            annotations and issue list.
          </li>
          <li>
            <strong>Third pass — skim:</strong> recitals and standard
            representations you have seen in your practice area — never
            skim a clause you do not recognize.
          </li>
        </ul>
        <p>
          Do not RSVP an entire MSA on day one. Do consider paced reading for
          narrative schedules, email threads converted to PDF, or memo-style
          advice letters where linear flow dominates.
        </p>

        <h2 id="pdf-workflow">A PDF workflow that scales</h2>
        <p>
          Most legal reading is PDF-shaped — court filings, redlines, closed
          discovery. A minimal stack:
        </p>
        <ol>
          <li>
            <strong>Ingest once.</strong> Put the matter PDF where your phone
            can reach it (commute, waiting rooms) instead of re-downloading
            from email each time.
          </li>
          <li>
            <strong>Map on desktop,</strong> pace on mobile for narrative
            sections when you have ten spare minutes.
          </li>
          <li>
            <strong>Export notes</strong> back to your matter system — paced
            reading without capture is entertainment, not practice.
          </li>
        </ol>
        <p>
          ReadFast&apos;s PDF import targets that middle step: not replacing
          Westlaw or your DMS, but finishing the linear chunks that otherwise
          die in tab seventeen.
        </p>

        <h2 id="paced-sections">When paced reading helps</h2>
        <p>
          Paced reading — RSVP or highlight — fits legal work when:
        </p>
        <ul>
          <li>The section is mostly linear prose (facts, background, letter).</li>
          <li>You have already structure-mapped and know what to ignore.</li>
          <li>Notifications are the bottleneck, not vocabulary.</li>
          <li>You need a <em>complete first pass</em> before annotation.</li>
        </ul>
        <p>
          It fits poorly when layout is the argument — comparison charts,
          contract cross-references, appendices with interdependent tables.
          Switch gears without ego. The win is billing fewer hours on
          boilerplate and the same hours on analysis — not boasting about WPM
          in the associate lounge.
        </p>

        <h2 id="faq">FAQ</h2>
        {faqs.map((faq) => (
          <Fragment key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </Fragment>
        ))}
      </ArticleShell>
    </>
  );
}
