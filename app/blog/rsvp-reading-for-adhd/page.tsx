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
} from "@/lib/blog-jsonld";

const post = getPost("rsvp-reading-for-adhd");

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  metadataBase: new URL("https://readfast.app"),
  alternates: {
    canonical: "/blog/rsvp-reading-for-adhd/",
  },
  keywords: post.keywords,
  openGraph: {
    title: post.title,
    description: post.description,
    url: "https://readfast.app/blog/rsvp-reading-for-adhd",
    siteName: "ReadFast",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RSVP Reading for ADHD — ReadFast Blog",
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
    question: "Why do ADHD readers re-read the same line repeatedly?",
    answer:
      "Often it is not decoding failure — it is attention leaving the line before meaning consolidates. Open pages invite eye-hunting, peripheral distractions, and 'just checking' other tabs. RSVP reduces those logistics by presenting words in one place at an external pace, so forward motion does not depend entirely on self-generated momentum.",
  },
  {
    question: "Is RSVP proven to help ADHD specifically?",
    answer:
      "There is no large ADHD-only RSVP trial that settles the question for every reader. What we have is converging evidence: external pacing helps many people with attention variability, and RSVP removes saccade-heavy scanning that ADHD brains often struggle to sustain. Treat it as a promising tool to test, not a clinical claim.",
  },
  {
    question: "What WPM should ADHD readers start at with RSVP?",
    answer:
      "Start at or slightly below your comfortable silent reading speed — often 200–280 WPM for adult prose. Raise speed only when you can paraphrase each paragraph. Racing ahead feels productive and usually destroys comprehension, which triggers the re-read loop you are trying to escape.",
  },
  {
    question: "When is RSVP a bad fit for ADHD reading?",
    answer:
      "Dense academic PDFs with heavy cross-references, illustrated textbooks, legal contracts you must annotate, and anything where spatial layout carries meaning. For those, combine shorter sessions, highlight pacing, or TTS — see how to focus while reading with ADHD for a wider toolkit.",
  },
  {
    question: "How is this different from a general ADHD reading app roundup?",
    answer:
      "App roundups compare categories (RSVP, TTS, highlight pacers). This article goes deeper on one mechanism — rapid serial visual presentation — why it maps onto common ADHD failure modes, and how to run a fair one-week trial without expecting magic.",
  },
];

const toc = [
  { id: "adhd-reading-loop", label: "The ADHD reading loop" },
  { id: "what-rsvp-does", label: "What RSVP actually changes" },
  { id: "research-lens", label: "What the research lens suggests" },
  { id: "vs-other-tools", label: "RSVP vs other ADHD tools" },
  { id: "how-to-try", label: "How to try RSVP with ADHD" },
  { id: "limits", label: "Honest limits" },
  { id: "faq", label: "FAQ" },
];

export default function RsvpReadingForAdhdPage() {
  return (
    <>
      <BlogJsonLd
        data={[
          buildBlogPostingJsonLd(post),
          buildFaqPageJsonLd(faqs),
          buildBreadcrumbJsonLd(post),
        ]}
      />
      <ArticleShell
        post={post}
        toc={toc}
        lede="ADHD reading problems are often logistics problems dressed up as motivation problems. RSVP attacks the logistics — eye movements, open-ended pacing, and the infinite re-read loop — so attention has fewer places to leak."
        cta={
          <ArticleCta
            title="Try external pace with Focus Mode"
            primaryHref="/rsvp"
            primaryLabel="Try RSVP in Your Browser"
            secondaryHref="/"
            secondaryLabel="Download ReadFast Free"
          >
            <p>
              ReadFast&apos;s Focus Mode pairs RSVP pacing with a quieter
              reading screen — useful when your brain needs a rail, not another
              willpower lecture. Import a PDF or article you keep abandoning
              and run one finishable session.
            </p>
          </ArticleCta>
        }
      >
        <p>
          If you have ADHD, you have probably lived this scene: open the
          assignment, read three sentences, realize you have been staring at
          the same clause while thinking about lunch, scroll back to the top,
          repeat. The book is not too hard. Your attention simply will not
          stay on the line long enough for meaning to stick.
        </p>
        <p>
          Most ADHD reading advice focuses on environment and habits — shorter
          sessions, phone in another room, body doubling. That advice is
          real and necessary. This article adds a mechanism layer:{" "}
          <Link href="/blog/what-is-rsvp-reading">RSVP reading</Link>, which
          presents words one after another at a fixed point so your eyes stop
          hunting across the page. For many ADHD readers, that single change
          breaks the re-read trap.
        </p>

        <aside className="blog-answer-capsule">
          <p className="blog-answer-capsule-label">Direct answer</p>
          <p>
            ADHD readers often re-read lines because attention leaves before
            meaning consolidates — not because decoding failed. RSVP removes
            eye-hunting logistics and adds external pace, which research and
            clinical experience suggest helps many people with attention
            variability finish linear text. Test at moderate WPM; it is not
            universal.
          </p>
        </aside>

        <h2 id="adhd-reading-loop">The ADHD reading loop</h2>
        <p>
          Typical silent reading asks you to orchestrate several jobs at
          once: move your eyes, suppress distractions, subvocalize or not,
          update a mental model, and decide when to continue versus re-read.
          ADHD brains often have enough horsepower for each job individually
          but struggle to keep the bundle online — especially on boring or
          ambiguous text.
        </p>
        <p>
          The failure mode looks like regression. You jump back not because
          the sentence was unclear but because you were not fully there when
          you passed it. Each backward jump resets momentum and burns time.
          Guilt follows; avoidance follows guilt. The PDF stays open for
          days.
        </p>
        <p>
          General focus tactics — covered in{" "}
          <Link href="/blog/how-to-focus-while-reading-adhd">
            how to focus while reading with ADHD
          </Link>{" "}
          — reduce environmental noise. RSVP reduces <em>on-page</em> noise:
          fewer fixation decisions, fewer places for attention to drift
          before the next word arrives.
        </p>

        <h2 id="what-rsvp-does">What RSVP actually changes</h2>
        <p>
          In normal reading, your eyes saccade across lines, regress
          occasionally, and compete with peripheral movement on the screen.
          RSVP collapses that into a single stream at a set speed. The app
          — not your moment-to-moment self-control — decides when the next
          word appears.
        </p>
        <p>
          Three consequences matter for ADHD readers:
        </p>
        <ol>
          <li>
            <strong>Forward default.</strong> Backward jumps require an
            intentional pause or restart, not an unconscious flick.
          </li>
          <li>
            <strong>Reduced visual clutter.</strong> One word (or chunk) in
            focus beats a full page of tempting paragraphs below the fold.
          </li>
          <li>
            <strong>Session boundaries.</strong> A paced pass has a measurable
            end — helpful for brains that underestimate time and overestimate
            &ldquo;just one more minute.&rdquo;
          </li>
        </ol>
        <p>
          RSVP does not inject interest into boring text. It removes one
          major friction source so interest and comprehension have a fighting
          chance.
        </p>

        <h2 id="research-lens">What the research lens suggests</h2>
        <p>
          RSVP was developed in cognitive psychology to study reading without
          eye movements. Decades of work show that presentation rate, chunk
          size, and material difficulty strongly affect comprehension — faster
          is not automatically better.
        </p>
        <p>
          ADHD-specific RSVP trials are thinner on the ground than we would
          like. What we can say carefully: external pacing and reduced
          oculomotor demand help many readers with attention variability;
          ADHD is one common profile where those constraints bind. Occupational
          and educational reports on reading interventions often rank
          structured pacing and reduced distraction among the more reliable
          supports — RSVP is one implementation of that idea.
        </p>
        <p>
          Avoid miracle claims. Some people dislike central flash presentation;
          some need spatial layout for technical material. RSVP is a hypothesis
          to test on <em>your</em> stack of abandoned PDFs, not a diagnosis
          treatment.
        </p>

        <InlineCallout
          title="One session, one document, measurable end"
          utmContent="blog_rsvp-reading-for-adhd"
          toolHref="/rsvp"
          toolLabel="Try RSVP in Your Browser"
        >
          <p>
            Pick a five-page article you have opened three times without
            finishing. Run it in Focus Mode at a moderate WPM. If you reach
            the end and can state the main point, RSVP earned another trial.
          </p>
        </InlineCallout>

        <h2 id="vs-other-tools">RSVP vs other ADHD tools</h2>
        <p>
          App roundups like{" "}
          <Link href="/blog/best-reading-apps-for-adhd">
            best reading apps for ADHD
          </Link>{" "}
          lump RSVP with TTS, bionic fonts, and highlight pacers. The
          distinction matters:
        </p>
        <ul>
          <li>
            <strong>RSVP</strong> — best when eyes drift and regression is
            the enemy; linear articles and memos.
          </li>
          <li>
            <strong>TTS</strong> — best when auditory channel is stronger,
            eyes are tired, or you need mobility.
          </li>
          <li>
            <strong>Highlight pacers</strong> — best when you want spatial
            layout but still need a moving rail.
          </li>
        </ul>
        <p>
          Many ADHD readers combine tools: RSVP or highlight for desk focus,
          TTS for commute. The mistake is expecting any single download to
          replace session length limits, sleep, or meds where prescribed.
          Apps are scaffolding.
        </p>

        <h2 id="how-to-try">How to try RSVP with ADHD</h2>
        <p>
          A one-week trial beats endless research:
        </p>
        <ol>
          <li>
            <strong>Baseline WPM.</strong> Use a short speed test or guess
            your comfortable prose pace; start RSVP there, not at influencer
            WPM.
          </li>
          <li>
            <strong>Pick linear material.</strong> Blog posts, essays, policy
            summaries — not tables or casebooks on day one.
          </li>
          <li>
            <strong>Short blocks.</strong> Ten to fifteen minutes beats heroic
            hour-long plans that never start.
          </li>
          <li>
            <strong>Comprehension gate.</strong> After each chunk, one sentence
            aloud: what was that paragraph for? If you cannot answer, slow
            down.
          </li>
          <li>
            <strong>Log finish rate,</strong> not peak WPM. Did you close the
            tab? That is the metric ADHD readers usually care about.
          </li>
        </ol>
        <p>
          ReadFast&apos;s Focus Mode is built for this workflow: import a PDF,
          set pace, reduce chrome, finish. Free download; adjust speed when
          density spikes.
        </p>

        <h2 id="limits">Honest limits</h2>
        <p>
          RSVP will not fix every ADHD reading problem. Illustrated texts,
          math-heavy PDFs, and documents you must annotate heavily still want
          normal layout or TTS. Central flash can feel claustrophobic for
          some readers — if that is you, try highlight pacing instead.
        </p>
        <p>
          Comprehension still matters. External pace prevents drift; it does
          not replace understanding. If you speed up until words blur, you
          have rebuilt the re-read loop in a faster gear.
        </p>
        <p>
          Use RSVP as one rail in a system — environment, session length,
          accountability — not as proof that you should be able to read
          without support. The goal is finished reading with retained meaning,
          not performing neurotypical stamina.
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
