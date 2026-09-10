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

const post = getPost("how-to-read-your-inbox-faster");

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  metadataBase: new URL("https://readfast.app"),
  alternates: {
    canonical: "/blog/how-to-read-your-inbox-faster/",
  },
  keywords: post.keywords,
  openGraph: {
    title: post.title,
    description: post.description,
    url: "https://readfast.app/blog/how-to-read-your-inbox-faster",
    siteName: "ReadFast",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "How to Read Your Inbox Faster — ReadFast Blog",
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
    question: "How many emails and chat messages do knowledge workers read per day?",
    answer:
      "Exact counts vary by role and company, but industry reports commonly cite 100+ emails and 100+ chat messages per day for office workers — sometimes higher in Slack-heavy cultures. Treat those figures as directional, not personal diagnostics. The point is volume outpaces careful linear reading.",
  },
  {
    question: "Should I read email in arrival order?",
    answer:
      "Usually no. Triage by sender, subject, and whether an action or deadline exists — not by timestamp. Arrival order optimizes for other people's urgency, not yours.",
  },
  {
    question: "Can I speed-read Slack threads?",
    answer:
      "Skim and batch, mostly. Chat is non-linear and socially noisy — RSVP-style pacing fits poorly. Read the pinned outcome, the last ten messages, and any linked doc; ignore the joke thread unless you are the decision owner.",
  },
  {
    question: "When does RSVP belong in inbox workflow?",
    answer:
      "When email or a linked attachment is long linear prose you must finish — policy updates, investor letters, pasted memos — and notifications keep pulling you away. It is a finisher for extracted text, not a replacement for chat triage.",
  },
  {
    question: "How is this different from general work reading advice?",
    answer:
      "The companion piece on reading faster at work covers reports, Slack, and documents broadly. This article goes channel-by-channel on email, Slack, and Teams — where overload starts and which triage rules actually stick.",
  },
];

const toc = [
  { id: "overload-stats", label: "The inbox numbers problem" },
  { id: "email-triage", label: "Email triage that sticks" },
  { id: "slack-rules", label: "Slack without drowning" },
  { id: "teams", label: "Teams and async chat" },
  { id: "long-messages", label: "Long messages deserve a mode" },
  { id: "daily-rhythm", label: "A daily rhythm" },
  { id: "faq", label: "FAQ" },
];

const howToSteps = [
  {
    name: "Batch inbox checks",
    text: "Open email and chat at fixed windows — not continuously — so reading happens in deliberate passes instead of constant partial attention.",
  },
  {
    name: "Triage each message in seconds",
    text: "Decide archive, skim, speed-read, or deep-read using sender, subject, and any visible action line before committing to a full read.",
  },
  {
    name: "Apply channel-specific rules",
    text: "Use email rules for linear asks, Slack rules for threaded outcomes, and Teams rules for channel noise versus decision threads.",
  },
  {
    name: "Escalate long prose to paced reading",
    text: "When a message or attachment is dense linear text you must finish, extract it and use RSVP or Focus Mode for one uninterrupted pass.",
  },
  {
    name: "Capture actions and close",
    text: "Write decisions, owners, and deadlines in one note, then close the thread — re-reading from anxiety is not triage.",
  },
];

export default function HowToReadYourInboxFasterPage() {
  return (
    <>
      <BlogJsonLd
        data={[
          buildBlogPostingJsonLd(post),
          buildFaqPageJsonLd(faqs),
          buildBreadcrumbJsonLd(post),
          buildHowToJsonLd(
            "How to read your inbox faster without missing what matters",
            "Batch email and chat reading, apply channel-specific triage, and use paced reading for long linear messages you must finish.",
            howToSteps,
          ),
        ]}
      />
      <ArticleShell
        post={post}
        toc={toc}
        cta={
          <ArticleCta
            title="Finish the long email before the next ping"
            primaryHref="/rsvp"
            primaryLabel="Try RSVP in Your Browser"
            secondaryHref="/"
            secondaryLabel="Download ReadFast Free"
          >
            <p>
              When a pasted memo or policy doc needs one clean pass, ReadFast
              Focus Mode keeps you on the text instead of bouncing back to
              badges. Triage the inbox first; pace the pieces that survive.
            </p>
          </ArticleCta>
        }
      >
        <p>
          Your inbox is not one reading task. It is three different feeds —
          email, Slack, Teams — each optimized to interrupt you, mixed with
          the occasional twelve-paragraph message that should have been a
          doc. Falling behind is not a moral failure. It is what happens when
          you treat every ping like it deserves the same careful attention.
        </p>
        <p>
          This guide is the inbox companion to{" "}
          <Link href="/blog/how-to-read-faster-at-work">
            how to read faster at work
          </Link>
          : channel-specific triage for the places workplace text actually
          arrives, plus when paced reading belongs in the mix.
        </p>

        <aside className="blog-answer-capsule">
          <p className="blog-answer-capsule-label">Direct answer</p>
          <p>
            Read your inbox faster by batching checks, triaging each message
            in seconds (archive, skim, speed-read, or deep-read), and using
            channel-specific rules — not arrival order. Industry reports
            commonly cite 100+ emails and 100+ chat messages daily; paced
            reading helps finish long linear attachments, not every Slack joke.
          </p>
        </aside>

        <h2 id="overload-stats">The inbox numbers problem</h2>
        <p>
          Surveys and workplace telemetry vary, but the direction is
          consistent: knowledge workers touch far more messages per day than
          they can deeply read. Industry reports commonly cite{" "}
          <strong>100+ emails</strong> and{" "}
          <strong>100+ chat messages</strong> daily — higher in notification-heavy
          cultures. Your mileage differs by role; the structural point does
          not: volume beats linear reading unless you triage.
        </p>
        <p>
          Email pretends to be asynchronous but trains urgency through unread
          badges. Slack and Teams pretend to be casual but become the real
          record for decisions, links, and half-written specs. Reading
          &ldquo;the inbox&rdquo; without separating channels is how
          afternoons evaporate.
        </p>
        <p>
          The goal is not inbox zero for sport. It is extracting actions and
          risks at the lowest attention cost — then protecting blocks for the
          messages that actually need a full pass.
        </p>

        <h2 id="email-triage">Email triage that sticks</h2>
        <p>
          Email is the most linear of the three channels — which means triage
          rules transfer well:
        </p>
        <ol>
          <li>
            <strong>Preview line scan:</strong> sender, subject, first
            sentence, any bullet list of next steps.
          </li>
          <li>
            <strong>Four-way sort:</strong> archive/delete, skim, speed-read,
            deep-read. Decide in under ten seconds when possible.
          </li>
          <li>
            <strong>Ask detection:</strong> no ask and no date → often
            skim-or-archive. Ask without deadline → clarify before writing
            an essay.
          </li>
          <li>
            <strong>Numbers and commitments:</strong> deep-read the paragraph
            that contains them even if the rest is fluff.
          </li>
        </ol>
        <p>
          Stop reading in arrival order unless your job is literal first-responder
          support. Sort by project, client, or flag — whatever matches how
          consequences show up in your week.
        </p>
        <p>
          Long pasted memos in email bodies are a special case: they look like
          mail but behave like documents. Structure-map, then consider paced
          reading on the extracted text — not speed-scrolling inside Gmail.
        </p>

        <h2 id="slack-rules">Slack without drowning</h2>
        <p>
          Slack rewards partial attention and punishes completeness. Rules
          that actually help:
        </p>
        <ul>
          <li>
            <strong>Batch non-urgent channels</strong> twice daily instead of
            living in the sidebar.
          </li>
          <li>
            <strong>Read outcomes, not play-by-play:</strong> pinned message,
            final decision, linked doc — not every reply.
          </li>
          <li>
            <strong>Skim ambient channels;</strong> speed-read only threads
            where you own a deliverable.
          </li>
          <li>
            <strong>Convert decisions to tasks</strong> in your system; do not
            treat unread as memory.
          </li>
        </ul>
        <p>
          RSVP-style pacing rarely fits chat UI. If someone drops a three-page
          Notion link, open the doc and apply document triage from the work
          reading guide — do not pretend the thread is the reading surface.
        </p>

        <InlineCallout
          title="When the attachment is the real message"
          utmContent="blog_how-to-read-your-inbox-faster"
          toolHref="/rsvp"
          toolLabel="Try RSVP in Your Browser"
        >
          <p>
            Forward long linear attachments to a paced session in Focus Mode.
            One uninterrupted pass beats seventeen partial reads between
            emoji reactions.
          </p>
        </InlineCallout>

        <h2 id="teams">Teams and async chat</h2>
        <p>
          Microsoft Teams duplicates Slack&apos;s overload patterns with extra
          calendar coupling. Channel noise, @mentions, and meeting chat
          overlap — so duplicate the same triage instincts:
        </p>
        <ul>
          <li>Mute channels that are FYI-only unless you are on call.</li>
          <li>
            Treat @mentions as triage queue, not immediate deep-read queue.
          </li>
          <li>
            Move specs and policies to stored docs; chat is for coordination,
            not authoritative text.
          </li>
        </ul>
        <p>
          Teams-heavy orgs often see higher message counts in telemetry than
          email — especially with hybrid meeting follow-ups. Batch reading
          matters more, not less.
        </p>

        <h2 id="long-messages">Long messages deserve a mode</h2>
        <p>
          The failure mode in inbox work is treating a policy PDF linked from
          Slack the same way you treat a one-line ping. Long linear prose
          needs a mode switch:
        </p>
        <ol>
          <li>Structure-map headings and summary.</li>
          <li>Identify load-bearing sections.</li>
          <li>
            Run a paced pass on those sections with{" "}
            <Link href="/blog/what-is-rsvp-reading">RSVP</Link> or Focus
            Mode when notifications are the bottleneck.
          </li>
          <li>Paraphrase one sentence and capture actions.</li>
        </ol>
        <p>
          This is where{" "}
          <Link href="/blog/skimming-vs-speed-reading-vs-deep-reading">
            skimming vs speed reading vs deep reading
          </Link>{" "}
          stops being theory. Chat gets skim. Linked memos get speed or deep.
          Mixing them up is how important updates feel &ldquo;read&rdquo; but
          are not retained.
        </p>

        <h2 id="daily-rhythm">A daily rhythm</h2>
        <p>
          A lightweight schedule beats heroic inbox marathons:
        </p>
        <ul>
          <li>
            <strong>Morning (10–15 min):</strong> email triage + priority
            mentions. Capture only your actions.
          </li>
          <li>
            <strong>Midday (10 min):</strong> skim what arrived; escalate
            only changed decisions.
          </li>
          <li>
            <strong>One focus block (25 min):</strong> longest surviving
            attachment or newsletter you must actually read — paced if needed.
          </li>
          <li>
            <strong>End of day (5 min):</strong> clear or schedule; ambiguous
            tabs become tomorrow&apos;s guilt.
          </li>
        </ul>
        <p>
          Measure success by missed deadlines and surprise escalations — not
          by unread count aesthetics. The inbox is a funnel, not a library.
          Read what moves work; pace what deserves retention; ignore the rest
          without shame.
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
