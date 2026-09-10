export type BlogCategory =
  | "technique"
  | "science"
  | "data"
  | "audience"
  | "comparison"
  | "habits"
  | "trends";

export const BLOG_CATEGORIES: BlogCategory[] = [
  "technique",
  "science",
  "data",
  "audience",
  "comparison",
  "habits",
  "trends",
];

export const CATEGORY_LABELS: Record<BlogCategory, string> = {
  technique: "Technique",
  science: "Science",
  data: "Data",
  audience: "Audience",
  comparison: "Comparison",
  habits: "Habits",
  trends: "Trends",
};

export const CATEGORY_DESCRIPTIONS: Record<BlogCategory, string> = {
  technique:
    "Practical speed-reading methods — chunking, RSVP, pacing, and drills you can train.",
  science:
    "What research actually shows about reading speed, attention, and comprehension.",
  data: "Benchmarks, WPM charts, and how to interpret your reading speed test results.",
  audience:
    "Guides for students, professionals, ADHD readers, ESL learners, and exam-takers.",
  comparison:
    "Side-by-side looks at apps, formats, and methods so you can pick what fits.",
  habits: "Systems for finishing more books, protecting focus, and building a reading practice.",
  trends:
    "Culture, AI, and attention shifts that are changing how — and why — we read.",
};

export type BlogPost = {
  slug: string;
  href: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  readingMinutes: number;
  category: BlogCategory;
  tags: string[];
  keywords: string[];
  ogImage?: string;
};

export const posts: BlogPost[] = [
  {
    slug: "ai-summaries-vs-reading-comprehension",
    href: "/blog/ai-summaries-vs-reading-comprehension",
    title:
      "AI Summaries Are Quietly Making You a Worse Reader — Here's the Research",
    description:
      "Relying on ChatGPT-style summaries can cut comprehension and persistence. Here's what recent studies show — and how paced, active reading protects the skill AI shortcuts skip.",
    date: "2026-09-10",
    readingMinutes: 8,
    category: "trends",
    tags: ["ai", "comprehension", "summaries", "deep-reading", "habits"],
    keywords: [
      "AI summaries vs reading",
      "does ChatGPT hurt reading comprehension",
      "AI summary reading skill",
      "should I read or use AI summary",
      "AI making you a worse reader",
    ],
  },
  {
    slug: "rsvp-reading-for-adhd",
    href: "/blog/rsvp-reading-for-adhd",
    title:
      "RSVP Reading for ADHD: What the Research on Reading Without Eye Movements Shows",
    description:
      "ADHD readers often re-read the same line five times. RSVP removes eye-hunting logistics so attention stays on meaning — what the research suggests, where it helps, and how to try it.",
    date: "2026-09-10",
    readingMinutes: 8,
    category: "audience",
    tags: ["adhd", "rsvp", "focus", "research", "speed-reading"],
    keywords: [
      "RSVP reading for ADHD",
      "ADHD RSVP",
      "reading without eye movements ADHD",
      "ADHD focus reading app",
      "paced reading ADHD",
    ],
  },
  {
    slug: "speed-reading-for-lawyers",
    href: "/blog/speed-reading-for-lawyers",
    title: "Speed Reading for Lawyers: Getting Through Briefs and Contracts Faster",
    description:
      "Legal reading is high-stakes volume work. Learn triage for briefs and contracts, when paced reading helps, and how to protect accuracy while reclaiming billable hours from document stacks.",
    date: "2026-09-10",
    readingMinutes: 8,
    category: "audience",
    tags: ["lawyers", "professionals", "contracts", "pdf", "productivity"],
    keywords: [
      "speed reading for lawyers",
      "how to read contracts faster",
      "legal brief reading tips",
      "read case law faster",
      "lawyer reading speed",
    ],
  },
  {
    slug: "how-to-read-your-inbox-faster",
    href: "/blog/how-to-read-your-inbox-faster",
    title:
      "How to Read Your Inbox Faster: Fixing Email and Slack/Teams Overload",
    description:
      "Knowledge workers face 100+ emails and 150+ chat messages a day. Here's a channel-specific triage system for email, Slack, and Teams — plus when paced reading belongs in the mix.",
    date: "2026-09-10",
    readingMinutes: 8,
    category: "audience",
    tags: ["email", "slack", "teams", "productivity", "professionals"],
    keywords: [
      "how to read emails faster",
      "inbox overload",
      "read Slack faster",
      "Microsoft Teams message overload",
      "process inbox faster",
    ],
  },
  {
    slug: "best-read-it-later-apps-pocket-alternatives",
    href: "/blog/best-read-it-later-apps-pocket-alternatives",
    title:
      "Pocket Shut Down: The Best Read-It-Later Apps for Speed Readers in 2026",
    description:
      "Mozilla Pocket is gone. Compare the best Pocket alternatives for speed readers — and how to stop hoarding articles and actually finish what you save.",
    date: "2026-09-10",
    readingMinutes: 9,
    category: "comparison",
    tags: ["pocket", "read-it-later", "apps", "comparison", "habits"],
    keywords: [
      "Pocket alternatives 2026",
      "best read it later apps",
      "Pocket shut down alternatives",
      "Instapaper vs Readwise",
      "read later apps for speed readers",
    ],
  },
  {
    slug: "read-52-books-a-year-realistic",
    href: "/blog/read-52-books-a-year-realistic",
    title:
      "Is Reading 52 Books a Year Realistic? The Math (and a Plan) That Actually Works",
    description:
      "One book a week sounds heroic until you do the pages-per-day math. Here's what 52 books/year really requires at your WPM — and a sustainable plan that avoids reading-challenge burnout.",
    date: "2026-09-10",
    readingMinutes: 8,
    category: "habits",
    tags: ["reading-challenge", "habits", "tbr", "wpm", "books"],
    keywords: [
      "is reading 52 books a year realistic",
      "how to read 52 books a year",
      "1 book a week",
      "Goodreads reading challenge",
      "how many books a year is realistic",
    ],
  },
  {
    slug: "how-to-read-faster-in-a-second-language",
    href: "/blog/how-to-read-faster-in-a-second-language",
    title:
      "How to Read Faster in a Second Language: ESL Reading Speed Strategies",
    description:
      "Second-language reading often sits at 100–200 WPM — and that is normal. Learn research-backed ways to raise ESL reading speed without sacrificing comprehension.",
    date: "2026-09-10",
    readingMinutes: 8,
    category: "audience",
    tags: ["esl", "second-language", "bilingual", "reading-speed", "students"],
    keywords: [
      "how to read faster in a second language",
      "ESL reading speed",
      "increase reading speed English second language",
      "normal reading speed second language",
      "bilingual reading strategies",
    ],
  },
  {
    slug: "speed-reading-for-exams-uk-australia-canada",
    href: "/blog/speed-reading-for-exams-uk-australia-canada",
    title:
      "Timed Reading Exams in the UK, Australia, and Canada: GCSE, A-Level, HSC, and OSSLT Strategies",
    description:
      "Timed comprehension papers reward structure mapping more than raw WPM. Practical strategies for GCSE, A-Level, HSC/VCE, and Canada's OSSLT — plus when paced practice helps.",
    date: "2026-09-10",
    readingMinutes: 9,
    category: "audience",
    tags: ["exams", "uk", "australia", "canada", "students", "comprehension"],
    keywords: [
      "GCSE reading comprehension tips",
      "A-Level timed reading strategy",
      "HSC reading comprehension",
      "OSSLT reading tips",
      "speed reading for UK exams",
    ],
  },
  {
    slug: "readfast-vs-spreeder",
    href: "/blog/readfast-vs-spreeder",
    title: "ReadFast vs Spreeder: Which RSVP Reading App Is Better in 2026?",
    description:
      "An honest head-to-head of ReadFast and Spreeder — RSVP features, platforms, training style, pricing fit, and who each app serves best.",
    date: "2026-09-10",
    readingMinutes: 8,
    category: "comparison",
    tags: ["apps", "comparison", "rsvp", "spreeder", "readfast"],
    keywords: [
      "ReadFast vs Spreeder",
      "Spreeder alternative",
      "best RSVP app 2026",
      "Spreeder vs ReadFast",
      "RSVP reading app comparison",
    ],
  },
  {
    slug: "readfast-vs-speechify",
    href: "/blog/readfast-vs-speechify",
    title:
      "ReadFast vs Speechify: RSVP Speed Reading vs Text-to-Speech, Compared",
    description:
      "Speechify is audio-first TTS; ReadFast is visual RSVP training. Compare methods, use cases, pricing fit, and when you might want both.",
    date: "2026-09-10",
    readingMinutes: 8,
    category: "comparison",
    tags: ["apps", "comparison", "speechify", "tts", "rsvp", "readfast"],
    keywords: [
      "ReadFast vs Speechify",
      "Speechify vs RSVP",
      "Speechify alternative for speed reading",
      "TTS vs speed reading app",
      "Speechify vs ReadFast",
    ],
  },
  {
    slug: "why-reading-feels-difficult-now",
    href: "/blog/why-reading-feels-difficult-now",
    title: "Why Reading Feels So Difficult Now",
    description:
      "You open a book, read three paragraphs, and reach for your phone. It’s not that books got boring — your brain learned a different rhythm. Here’s why stillness feels hard, and how to get lost in a page again.",
    date: "2026-09-08",
    readingMinutes: 6,
    category: "habits",
    tags: ["attention", "focus", "deep-reading", "habits", "boredom"],
    keywords: [
      "why reading feels difficult",
      "can't focus on reading",
      "hard to read books anymore",
      "reading attention span",
      "why I can't finish books",
    ],
  },
  {
    slug: "history-of-silent-reading",
    href: "/blog/history-of-silent-reading",
    title: "The Strange History of Reading Silently",
    description:
      "For much of history, reading was meant to be heard. From Augustine’s surprise at Ambrose to printing and the novel — how silent reading became normal, and what today’s fragment flood asks of us.",
    date: "2026-09-08",
    readingMinutes: 7,
    category: "habits",
    tags: ["history", "silent-reading", "deep-reading", "habits", "attention"],
    keywords: [
      "history of silent reading",
      "when did people start reading silently",
      "reading aloud history",
      "St Augustine Ambrose silent reading",
      "history of reading books",
    ],
  },
  {
    slug: "reading-is-time-travel",
    href: "/blog/reading-is-time-travel",
    title: "Reading Is the Closest Thing We Have to Time Travel",
    description:
      "A book lets someone who lived centuries ago occupy your mind for an afternoon. Why deep reading expands one lifetime into many — and how to protect that rare kind of attention.",
    date: "2026-09-08",
    readingMinutes: 7,
    category: "habits",
    tags: ["deep-reading", "habits", "attention", "books", "why-read"],
    keywords: [
      "reading is time travel",
      "why reading matters",
      "power of reading books",
      "deep reading attention",
      "why you should read books",
    ],
  },
  {
    slug: "smartphones-killing-attention-span",
    href: "/blog/smartphones-killing-attention-span",
    title: "Are Smartphones Killing Our Attention Span? What the Research Says",
    description:
      "Phone notifications, endless feeds, and fragmented focus are reshaping how long we can stay with a page. Here’s what the evidence shows — and how to rebuild deep attention for reading.",
    date: "2026-09-08",
    readingMinutes: 8,
    category: "science",
    tags: ["attention", "focus", "smartphones", "deep-reading", "habits"],
    keywords: [
      "are smartphones killing our attention span",
      "smartphone attention span",
      "phone distraction reading",
      "attention span and phones",
      "how phones affect reading focus",
    ],
  },
  {
    slug: "tiktok-changing-how-we-read",
    href: "/blog/tiktok-changing-how-we-read",
    title: "Is TikTok Changing How We Read? Short-Form Video and Attention",
    description:
      "Short-form video trains the brain for rapid novelty. Learn how TikTok-style feeds affect reading stamina, comprehension, and what you can do to protect deep reading habits.",
    date: "2026-09-08",
    readingMinutes: 7,
    category: "science",
    tags: ["tiktok", "attention", "deep-reading", "habits", "focus"],
    keywords: [
      "is TikTok changing how we read",
      "TikTok reading attention",
      "short form video reading",
      "TikTok effect on reading",
      "social media and reading habits",
    ],
  },
  {
    slug: "why-people-read-shorter-content",
    href: "/blog/why-people-read-shorter-content",
    title: "Why Are People Reading Shorter Things? The Shift to Skim Culture",
    description:
      "From headlines to threads, attention economics push us toward shorter text. Here’s why long-form is declining, what we lose when we only skim, and how to reclaim deep reading.",
    date: "2026-09-08",
    readingMinutes: 7,
    category: "science",
    tags: ["skimming", "deep-reading", "habits", "attention", "comprehension"],
    keywords: [
      "why are people reading shorter things",
      "short content reading habits",
      "decline of long form reading",
      "skim culture",
      "why people skim instead of read",
    ],
  },
  {
    slug: "ebooks-vs-physical-books",
    href: "/blog/ebooks-vs-physical-books",
    title: "Are E-Books Better Than Physical Books? A Research-Backed Comparison",
    description:
      "Comprehension, retention, convenience, and cost — an honest comparison of e-books vs print. When screens win, when paper wins, and how to get more from digital reading.",
    date: "2026-09-08",
    readingMinutes: 8,
    category: "comparison",
    tags: ["ebooks", "print", "comprehension", "comparison", "habits"],
    keywords: [
      "are ebooks better than physical books",
      "ebooks vs physical books",
      "ebook vs paperback comprehension",
      "digital reading vs print",
      "are e-books as good as print",
    ],
  },
  {
    slug: "kindle-vs-physical-books",
    href: "/blog/kindle-vs-physical-books",
    title: "Kindle vs Physical Books: Which Should You Choose in 2026?",
    description:
      "E-ink, portability, cost per book, and reading feel — a practical Kindle vs hardcover guide. Plus how to stay focused and finish more whether you read on paper or screen.",
    date: "2026-09-08",
    readingMinutes: 7,
    category: "comparison",
    tags: ["kindle", "ebooks", "print", "comparison", "habits"],
    keywords: [
      "Kindle vs physical books",
      "Kindle vs paperback",
      "is Kindle better than books",
      "Kindle or hardcover",
      "e-ink vs print reading",
    ],
  },
  {
    slug: "does-blue-light-affect-reading",
    href: "/blog/does-blue-light-affect-reading",
    title: "Does Blue Light Affect Reading? Sleep, Eyes, and Screen Habits",
    description:
      "Blue light, melatonin, eye strain, and late-night reading — what studies actually support. Practical tips to protect sleep and focus without giving up digital books.",
    date: "2026-09-08",
    readingMinutes: 7,
    category: "science",
    tags: ["blue-light", "sleep", "screens", "focus", "habits"],
    keywords: [
      "does blue light affect reading",
      "blue light reading sleep",
      "blue light eye strain reading",
      "reading on screens at night",
      "blue light filter reading",
    ],
  },
  {
    slug: "how-to-remember-what-you-read",
    href: "/blog/how-to-remember-what-you-read",
    title: "How to Remember What You Read: Science-Backed Techniques",
    description:
      "Most of what you read fades within a week. Learn retrieval practice, spaced repetition, and active recall — the methods that actually move ideas into long-term memory.",
    date: "2026-09-05",
    readingMinutes: 8,
    category: "habits",
    tags: ["memory", "retention", "active-recall", "spaced-repetition", "comprehension"],
    keywords: [
      "how to remember what you read",
      "remember what you read",
      "reading retention tips",
      "active recall reading",
      "spaced repetition reading",
    ],
  },
  {
    slug: "why-you-forget-what-you-read",
    href: "/blog/why-you-forget-what-you-read",
    title: "Why You Forget 90% of What You Read (And the Fix)",
    description:
      "Passive reading feels productive — then the material vanishes. Here’s why the forgetting curve hits readers so hard, why re-reading fails, and what to do instead.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "science",
    tags: ["memory", "forgetting-curve", "retention", "study", "comprehension"],
    keywords: [
      "why do I forget what I read",
      "forget what you read",
      "forgetting curve reading",
      "why re-reading doesn't work",
      "reading retention",
    ],
  },
  {
    slug: "active-reading-strategies",
    href: "/blog/active-reading-strategies",
    title: "Active Reading Strategies: How to Read With Intent and Remember More",
    description:
      "Active reading turns pages into knowledge. Preview, question, annotate, and recall — plus how PQ4R beats passive highlighting for dense material.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "technique",
    tags: ["active-reading", "pq4r", "annotation", "comprehension", "study"],
    keywords: [
      "active reading strategies",
      "active reading",
      "how to read actively",
      "pq4r method",
      "read with intent",
    ],
  },
  {
    slug: "how-to-read-faster-at-work",
    href: "/blog/how-to-read-faster-at-work",
    title:
      "How to Read Faster at Work: Emails, Reports, and Slack Without Falling Behind",
    description:
      "Inbox overload is a methodology problem, not a willpower problem. Learn triage, structure-mapping, and paced reading that keep professionals on top of documents.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "audience",
    tags: ["professionals", "productivity", "email", "reports", "rsvp"],
    keywords: [
      "how to read faster at work",
      "read emails faster",
      "process reports faster",
      "professional reading tips",
      "information overload reading",
    ],
  },
  {
    slug: "audiobooks-vs-reading-vs-speed-reading",
    href: "/blog/audiobooks-vs-reading-vs-speed-reading",
    title: "Audiobooks vs Reading vs Speed Reading: Which Is Actually Better?",
    description:
      "Research shows listening and reading are closer than the internet claims — with important caveats for dense material and multitasking. Here’s when each mode wins.",
    date: "2026-09-05",
    readingMinutes: 8,
    category: "comparison",
    tags: ["audiobooks", "reading", "speed-reading", "tts", "comprehension"],
    keywords: [
      "audiobooks vs reading",
      "audiobooks vs speed reading",
      "is listening as good as reading",
      "reading vs listening comprehension",
      "audiobook retention",
    ],
  },
  {
    slug: "text-to-speech-vs-rsvp",
    href: "/blog/text-to-speech-vs-rsvp",
    title: "Text-to-Speech vs RSVP: What's the Difference and When to Use Each",
    description:
      "TTS keeps your eyes free; RSVP keeps your focus locked. Learn which mode fits commuting, deep work, ADHD focus, and dense study — and when to combine them.",
    date: "2026-09-05",
    readingMinutes: 6,
    category: "comparison",
    tags: ["tts", "rsvp", "speed-reading", "accessibility", "focus"],
    keywords: [
      "text to speech vs rsvp",
      "tts vs speed reading",
      "rsvp reading vs audiobook",
      "when to use text to speech",
      "rsvp vs listening",
    ],
  },
  {
    slug: "speed-reading-for-exams",
    href: "/blog/speed-reading-for-exams",
    title: "Speed Reading for Exams: What Works for SAT, GRE, GMAT, and LSAT",
    description:
      "On timed verbal sections, raw speed without strategy backfires. Learn passage mapping, structural skimming, and question-first tactics that raise accuracy and pace.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "audience",
    tags: ["exams", "gre", "gmat", "sat", "students", "comprehension"],
    keywords: [
      "speed reading for exams",
      "speed reading for gre",
      "gmat reading comprehension strategy",
      "sat reading tips",
      "lsat reading speed",
    ],
  },
  {
    slug: "peripheral-vision-exercises-reading",
    href: "/blog/peripheral-vision-exercises-reading",
    title: "Peripheral Vision Reading Exercises: Widen Your Visual Span to Read Faster",
    description:
      "Your visual span limits how many letters you can process per fixation. Train it with word-span drills and Schulte tables — with honest caveats about what transfers.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "technique",
    tags: ["peripheral-vision", "visual-span", "schulte", "chunking", "exercises"],
    keywords: [
      "peripheral vision reading",
      "visual span reading",
      "schulte table reading",
      "eye span exercises",
      "widen peripheral vision reading",
    ],
  },
  {
    slug: "reading-habits-of-successful-people",
    href: "/blog/reading-habits-of-successful-people",
    title: "How Successful People Read: Habits Behind 50+ Books a Year",
    description:
      "Gates, Buffett, Obama, and others don’t just “read a lot” — they protect blocks of time, annotate hard, and treat reading as work. Steal the systems, not just the stats.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "habits",
    tags: ["habits", "productivity", "books", "inspiration", "tbr"],
    keywords: [
      "reading habits of successful people",
      "how successful people read",
      "bill gates reading habits",
      "warren buffett reading",
      "how to read 50 books a year",
    ],
  },
  {
    slug: "reading-tools-for-dyslexia",
    href: "/blog/reading-tools-for-dyslexia",
    title: "Reading Tools for Dyslexia: What Actually Helps (Honest Guide)",
    description:
      "Evidence-backed tools for dyslexic readers: TTS with synced highlighting, spacing and font controls, and paced reading — without overselling miracle fonts or cures.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "audience",
    tags: ["dyslexia", "accessibility", "tts", "focus", "tools"],
    keywords: [
      "reading tools for dyslexia",
      "dyslexia reading app",
      "best apps for dyslexia reading",
      "text to speech dyslexia",
      "opendyslexic font effectiveness",
    ],
  },
  {
    slug: "how-to-read-faster-without-losing-comprehension",
    href: "/blog/how-to-read-faster-without-losing-comprehension",
    title:
      "How to Read Faster Without Losing Comprehension: A Practical Plan",
    description:
      "Speed without understanding is just skimming. Learn the five evidence-backed habits that raise WPM while keeping comprehension intact — and how to measure both.",
    date: "2026-09-05",
    readingMinutes: 8,
    category: "technique",
    tags: [
      "speed-reading",
      "comprehension",
      "chunking",
      "subvocalization",
      "visual-pacer",
      "regression",
    ],
    keywords: [
      "how to read faster without losing comprehension",
      "read faster with comprehension",
      "increase reading speed",
      "speed reading techniques",
      "reading comprehension tips",
    ],
  },
  {
    slug: "average-reading-speed-by-age",
    href: "/blog/average-reading-speed-by-age",
    title: "Average Reading Speed by Age: WPM Charts and What They Mean",
    description:
      "Adults average about 238 WPM for silent non-fiction reading. See grade-level and adult benchmarks, why the old “300 WPM” figure is wrong, and how to interpret your own score.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "data",
    tags: ["reading-speed", "wpm", "benchmarks", "statistics"],
    keywords: [
      "average reading speed",
      "average reading speed by age",
      "reading speed wpm",
      "words per minute by age",
      "average adult reading speed",
    ],
  },
  {
    slug: "does-speed-reading-actually-work",
    href: "/blog/does-speed-reading-actually-work",
    title: "Does Speed Reading Actually Work? What the Research Says",
    description:
      "Honest look at the evidence: realistic gains to 400–600 WPM with solid comprehension are trainable. Claims of 1,000+ WPM are usually skimming. Here’s what holds up.",
    date: "2026-09-05",
    readingMinutes: 8,
    category: "science",
    tags: ["speed-reading", "research", "rsvp", "comprehension"],
    keywords: [
      "does speed reading work",
      "speed reading research",
      "speed reading science",
      "is speed reading real",
      "speed reading myths",
    ],
  },
  {
    slug: "does-bionic-reading-work",
    href: "/blog/does-bionic-reading-work",
    title: "Does Bionic Reading Work? What Studies Actually Found",
    description:
      "Bolding the first half of each word went viral — but controlled tests find little or no speed or comprehension gain. Here’s the evidence, and better ways to read faster.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "science",
    tags: ["bionic-reading", "research", "speed-reading", "typography"],
    keywords: [
      "does bionic reading work",
      "bionic reading research",
      "bionic reading study",
      "bionic reading effectiveness",
      "bionic reading myth",
    ],
  },
  {
    slug: "what-is-rsvp-reading",
    href: "/blog/what-is-rsvp-reading",
    title: "What Is RSVP Reading? Rapid Serial Visual Presentation Explained",
    description:
      "RSVP flashes words at a fixed point so your eyes stop scanning. Learn how it works, where comprehension holds, where it drops, and how to try it in your browser.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "technique",
    tags: ["rsvp", "speed-reading", "spritz", "reading-technology"],
    keywords: [
      "what is rsvp reading",
      "rsvp reading",
      "rapid serial visual presentation",
      "rsvp speed reading",
      "spritz reading",
    ],
  },
  {
    slug: "best-reading-apps-for-adhd",
    href: "/blog/best-reading-apps-for-adhd",
    title: "Best Reading Apps for ADHD in 2026: Focus Tools That Help You Finish",
    description:
      "ADHD readers often abandon pages mid-paragraph. Compare RSVP, focus-mode, and text-to-speech apps — and see which approaches actually help you finish what you start.",
    date: "2026-09-05",
    readingMinutes: 8,
    category: "audience",
    tags: ["adhd", "apps", "focus", "comparison"],
    keywords: [
      "best reading apps for adhd",
      "adhd reading app",
      "focus reading app",
      "adhd reading tools",
      "apps to help adhd read",
    ],
  },
  {
    slug: "how-to-focus-while-reading-adhd",
    href: "/blog/how-to-focus-while-reading-adhd",
    title: "How to Focus While Reading with ADHD: Techniques That Stick",
    description:
      "Practical focus tactics for ADHD brains: shorter sessions, external pacing, dual-channel input, and environments that reduce re-reading the same sentence five times.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "audience",
    tags: ["adhd", "focus", "techniques", "habits"],
    keywords: [
      "how to focus while reading adhd",
      "adhd reading tips",
      "focus while reading",
      "adhd can't focus on reading",
      "reading strategies for adhd",
    ],
  },
  {
    slug: "speed-reading-apps-compared",
    href: "/blog/speed-reading-apps-compared",
    title: "Best Speed Reading Apps Compared (2026): RSVP, Highlight & TTS",
    description:
      "Side-by-side comparison of ReadFast, Spreeder, Outread, Reedy, and Speechify — methods, platforms, pricing, and who each app is best for.",
    date: "2026-09-05",
    readingMinutes: 9,
    category: "comparison",
    tags: ["apps", "comparison", "rsvp", "spreeder", "outread"],
    keywords: [
      "best speed reading apps",
      "speed reading apps compared",
      "spreeder alternative",
      "best rsvp app",
      "outread vs spreeder",
    ],
  },
  {
    slug: "how-to-read-pdfs-faster-students",
    href: "/blog/how-to-read-pdfs-faster-students",
    title: "How to Read PDFs and Textbooks Faster: A Student’s Guide",
    description:
      "Assigned readings pile up fast. Learn a preview–pace–recall system for PDFs and textbooks, plus tools that keep speed and comprehension in balance.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "audience",
    tags: ["students", "pdf", "textbooks", "study"],
    keywords: [
      "how to read pdfs faster",
      "read textbooks faster",
      "speed reading for students",
      "pdf reading tips",
      "how to read assigned readings faster",
    ],
  },
  {
    slug: "reading-speed-test-results-explained",
    href: "/blog/reading-speed-test-results-explained",
    title: "Reading Speed Test Results Explained: Is Your WPM Score Good?",
    description:
      "Just finished a WPM test? Learn what your score and comprehension percentage mean, realistic targets by reader type, and the next training steps that actually move the needle.",
    date: "2026-09-05",
    readingMinutes: 6,
    category: "data",
    tags: ["reading-speed-test", "wpm", "comprehension", "benchmarks"],
    keywords: [
      "reading speed test results",
      "is my reading speed good",
      "wpm score meaning",
      "reading comprehension score",
      "what is a good reading speed",
    ],
  },
  {
    slug: "skimming-vs-speed-reading-vs-deep-reading",
    href: "/blog/skimming-vs-speed-reading-vs-deep-reading",
    title: "Skimming vs Speed Reading vs Deep Reading: When to Use Each",
    description:
      "These three modes solve different problems. A clear comparison of intent, technique, and trade-offs — so you stop using the wrong mode for the page in front of you.",
    date: "2026-09-05",
    readingMinutes: 6,
    category: "technique",
    tags: ["skimming", "speed-reading", "deep-reading", "comprehension"],
    keywords: [
      "skimming vs speed reading",
      "speed reading vs deep reading",
      "skimming vs reading",
      "when to skim",
      "deep reading",
    ],
  },
  {
    slug: "how-to-read-more-books-without-more-time",
    href: "/blog/how-to-read-more-books-without-more-time",
    title: "How to Read More Books Without More Time",
    description:
      "You don’t need an empty calendar — you need better habits, selective quitting, and a faster reading baseline. Practical systems for clearing your TBR without guilt.",
    date: "2026-09-05",
    readingMinutes: 7,
    category: "habits",
    tags: ["habits", "tbr", "productivity", "books"],
    keywords: [
      "how to read more books",
      "read more without more time",
      "reading habit",
      "tbr pile",
      "how to read more",
    ],
  },
  {
    slug: "stop-regression-reading",
    href: "/blog/stop-regression-reading",
    title:
      "Reading Regression: Why You Keep Re-Reading Lines (And How to Stop)",
    description:
      "Your eyes jump backwards 15–20% of the time without you noticing. Most of it is habit, not need. Learn what causes reading regression and how to build forward momentum instead.",
    date: "2026-09-03",
    readingMinutes: 6,
    category: "technique",
    tags: ["regression", "visual-pacer", "speed-reading", "eye-movement"],
    keywords: [
      "reading regression",
      "stop re-reading",
      "why do I re-read lines",
      "eye regression reading",
      "reduce reading regression",
    ],
  },
  {
    slug: "chunking-speed-reading",
    href: "/blog/chunking-speed-reading",
    title: "You're Reading One Word at a Time. Chunking Fixes That.",
    description:
      "Your eyes can capture multiple words in a single glance — but most readers never use that ability. Learn what chunking is, why it works, and three exercises to make it automatic.",
    date: "2026-09-03",
    readingMinutes: 6,
    category: "technique",
    tags: ["chunking", "speed-reading", "fixation", "peripheral-vision"],
    keywords: [
      "chunking speed reading",
      "chunking reading technique",
      "reading in chunks",
      "word chunking",
      "read faster",
    ],
  },
  {
    slug: "visual-pacer-reading-speed",
    href: "/blog/visual-pacer-reading-speed",
    title:
      "Your Eyes Drift Backwards While You Read. A Visual Pacer Fixes That.",
    description:
      "Most readers regress 10–20 times per 100 words without realising it. Learn what a visual pacer is, why it works, and how to use one to read faster starting today.",
    date: "2026-09-03",
    readingMinutes: 6,
    category: "technique",
    tags: ["visual-pacer", "regression", "speed-reading", "focus"],
    keywords: [
      "visual pacer reading",
      "finger reading technique",
      "eye drift reading",
      "reading pacer",
      "increase reading speed",
    ],
  },
  {
    slug: "reduce-subvocalization",
    href: "/blog/reduce-subvocalization",
    title:
      "The Voice in Your Head Is Reading This Right Now — And It's Slowing You Down",
    description:
      "Your inner voice is capping your reading speed at talking pace. Learn what subvocalization actually is and five field-tested ways to quiet it.",
    date: "2026-08-18",
    readingMinutes: 7,
    category: "technique",
    tags: ["subvocalization", "speed-reading", "inner-voice"],
    keywords: [
      "reduce subvocalization",
      "subvocalization",
      "inner voice reading",
      "stop subvocalizing",
      "subvocalization speed reading",
    ],
  },
  {
    slug: "speed-reading",
    href: "/blog/speed-reading",
    title: "Speed Reading: 5 Techniques to Read Faster with Better Focus",
    description:
      "Learn practical speed reading methods like visual pacing, chunking, and reduced regression.",
    date: "2026-04-17",
    readingMinutes: 3,
    category: "technique",
    tags: [
      "speed-reading",
      "techniques",
      "visual-pacer",
      "chunking",
      "subvocalization",
      "regression",
    ],
    keywords: [
      "speed reading",
      "speed reading techniques",
      "how to speed read",
      "read faster",
      "reading comprehension",
    ],
  },
  {
    slug: "speed-reading-comprehension",
    href: "/blog/speed-reading-comprehension",
    title:
      "The Need for Speed? Why Comprehension Matters More Than Racing Through Pages",
    description:
      "A comprehension-first take on speed reading and why deep reading leads to better retention.",
    date: "2026-05-14",
    readingMinutes: 2,
    category: "science",
    tags: ["comprehension", "deep-reading", "speed-reading"],
    keywords: [
      "speed reading comprehension",
      "speed reading vs comprehension",
      "deep reading",
      "read better",
      "reading retention",
    ],
  },
];

export function getPost(slug: string): BlogPost {
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) {
    throw new Error(`Unknown blog post: ${slug}`);
  }
  return post;
}

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return posts
    .filter((entry) => entry.category === category)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function isBlogCategory(value: string): value is BlogCategory {
  return (BLOG_CATEGORIES as string[]).includes(value);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPost(slug);
  const scored = posts
    .filter((entry) => entry.slug !== slug)
    .map((entry) => {
      const sharedTags = entry.tags.filter((tag) =>
        current.tags.includes(tag),
      ).length;
      const sameCategory = entry.category === current.category ? 2 : 0;
      return { entry, score: sharedTags + sameCategory };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.entry.date.localeCompare(a.entry.date);
    });

  const related = scored.slice(0, limit).map((item) => item.entry);
  if (related.length >= limit) return related;

  const extras = posts.filter(
    (entry) =>
      entry.slug !== slug && !related.some((r) => r.slug === entry.slug),
  );
  return [...related, ...extras].slice(0, limit);
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function getPostLastModified(post: BlogPost): string {
  return post.updated ?? post.date;
}
