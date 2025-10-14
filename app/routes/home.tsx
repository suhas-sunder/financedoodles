import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
========================================================= */
export function meta({}: Route.MetaArgs) {
  const title =
    "FinanceDoodles | Money Made Simple with Stories, Analogies & Visual Guides";
  const description =
    "FinanceDoodles explains finance, investing, and money psychology through creative stories and visuals. Learn saving, investing, inflation, and compound interest the smart, simple way.";
  const url = "https://financedoodles.com/";

  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "finance explained simply",
        "finance for beginners",
        "personal finance stories",
        "compound interest explained",
        "financial literacy",
        "behavioral finance",
        "money habits",
        "investing basics",
        "inflation explained",
        "finance analogies",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#064E3B" }, // dark emerald green
  ];
}

/* =========================================================
   LOADER
========================================================= */
export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* =========================================================
   CARD UTILITY
========================================================= */
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-xl border border-emerald-200 bg-white p-5 shadow-sm ${className}`}
  >
    {children}
  </div>
);

/* =========================================================
   PAGE
========================================================= */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "FinanceDoodles",
        url: "https://financedoodles.com/",
        description:
          "FinanceDoodles turns finance into relatable analogies, visuals, and short stories that make money concepts simple for everyone.",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://financedoodles.com/?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        name: "FinanceDoodles",
        url: "https://financedoodles.com/",
        logo: "https://financedoodles.com/logo.png",
        sameAs: [
          "https://www.youtube.com/@FinanceDoodles",
          "https://www.instagram.com/financedoodles/",
          "https://www.pinterest.com/financedoodles/",
        ],
      },
      {
        "@type": "EducationalOccupationalProgram",
        name: "FinanceDoodles Learning Program",
        description:
          "An educational initiative that promotes financial literacy through doodles, analogies, and storytelling. Designed for students, creators, and visual learners seeking to understand personal finance concepts safely and creatively.",
        educationalCredentialAwarded: "Financial Literacy Learning",
        hasCourse: {
          "@type": "Course",
          name: "Visual Finance Fundamentals",
          description:
            "A creative introduction to finance concepts such as compounding, inflation, and budgeting through art and storytelling.",
        },
        provider: {
          "@type": "Organization",
          name: "FinanceDoodles",
          url: "https://financedoodles.com/",
        },
        educationalUse: "informational",
        audience: {
          "@type": "Audience",
          audienceType: "general public",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is FinanceDoodles?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "FinanceDoodles is a creative education platform that explains financial concepts using analogies, doodles, and short stories for easier understanding.",
            },
          },
          {
            "@type": "Question",
            name: "Is FinanceDoodles financial advice?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. FinanceDoodles provides educational explanations and creative analogies only. It is not a source of personalized financial or investment advice.",
            },
          },
          {
            "@type": "Question",
            name: "What topics does FinanceDoodles cover?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Topics include saving, compound interest, credit, inflation, investing basics, behavioral finance, and money habits, all explained through visual storytelling.",
            },
          },
          {
            "@type": "Question",
            name: "Why use analogies for finance?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Analogies make complex concepts relatable. FinanceDoodles translates financial terms into real-world stories and examples to make them memorable.",
            },
          },
          {
            "@type": "Question",
            name: "Who can use FinanceDoodles?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Students, professionals, and lifelong learners, anyone who wants to understand how money works without reading technical textbooks.",
            },
          },
          {
            "@type": "Question",
            name: "Does FinanceDoodles teach investing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It explains investing fundamentals, risk, diversification, compounding, and long-term growth, in story format. It does not give financial advice.",
            },
          },
          {
            "@type": "Question",
            name: "Is the content beginner friendly?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. FinanceDoodles starts from basic money principles and gradually introduces more complex ideas with simple illustrations.",
            },
          },
          {
            "@type": "Question",
            name: "Does it cover financial psychology?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Many stories explore emotional spending, saving habits, and how our brains respond to money, risk, and reward.",
            },
          },
          {
            "@type": "Question",
            name: "What makes FinanceDoodles unique?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It blends financial literacy with creative storytelling, making abstract ideas like compounding or inflation easy and enjoyable to grasp.",
            },
          },
          {
            "@type": "Question",
            name: "Are visuals and doodles part of every post?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Each article uses simplified visuals, metaphors, or doodles to reinforce learning and memory retention.",
            },
          },
          {
            "@type": "Question",
            name: "Does FinanceDoodles have video lessons?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Video explainers and animations will launch on the FinanceDoodles YouTube channel in 2030.",
            },
          },
          {
            "@type": "Question",
            name: "Is FinanceDoodles free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. All articles are free to read. Future premium options may include printable visual guides or eBook collections.",
            },
          },
          {
            "@type": "Question",
            name: "Can I share FinanceDoodles content?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, sharing for educational purposes is welcome with credit to FinanceDoodles.com.",
            },
          },
          {
            "@type": "Question",
            name: "Will FinanceDoodles add calculators or tools?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Planned interactive visual tools include a compound interest simulator and budgeting doodle sheet for visual learners. All tools are strictly educational and do not provide financial advice.",
            },
          },
          {
            "@type": "Question",
            name: "Does it discuss real-world finance history?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Historical stories like Tulip Mania or the Dot-Com Bubble help explain recurring financial behaviors and psychology.",
            },
          },
          {
            "@type": "Question",
            name: "How does FinanceDoodles stay unbiased?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "All explanations focus on universal principles, not opinions or financial recommendations. FinanceDoodles remains brand-neutral and educational.",
            },
          },
          {
            "@type": "Question",
            name: "Can teachers use FinanceDoodles in class?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Educators may cite or display content in classrooms under educational fair use with credit to FinanceDoodles.com.",
            },
          },
          {
            "@type": "Question",
            name: "Does it work for visual learners?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Exactly. FinanceDoodles was built for visual and story-oriented learners who prefer creative explanations over complex formulas.",
            },
          },
          {
            "@type": "Question",
            name: "When will FinanceDoodles launch its newsletter?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The weekly newsletter launches in 2030 and features one illustrated financial story per week covering timeless money lessons.",
            },
          },
        ],
      },
    ],
  } as const;

  return (
    <main className="bg-emerald-50/30 text-emerald-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HEADER BAR */}
      <div className="border-b border-emerald-100 bg-emerald-50/70">
        <div className="mx-auto max-w-7xl px-4 py-2 text-sm text-emerald-700">
          Learn finance through creativity • Updated{" "}
          {new Date(nowISO).toLocaleDateString()}
        </div>
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold tracking-tight text-emerald-900">
              Learn Money the Creative Way
            </h1>
            <p className="text-lg text-emerald-800 leading-relaxed">
              <strong>FinanceDoodles</strong> explains saving, investing, and
              money psychology using stories, doodles, and simple analogies.
              Finance doesn’t have to be dry-it can be visual, memorable, and
              fun.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a
                href="#stories"
                className="rounded-md border border-emerald-300 bg-white px-4 py-2 text-emerald-800 shadow-sm hover:bg-emerald-100"
              >
                Read Stories
              </a>
              <a
                href="#topics"
                className="rounded-md border border-emerald-300 bg-white px-4 py-2 text-emerald-800 shadow-sm hover:bg-emerald-100"
              >
                Explore Topics
              </a>
            </div>
          </div>
          <Card>
            <h2 className="text-base font-semibold text-emerald-900">
              Featured Lessons
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-emerald-800 sm:grid-cols-2">
              <li>💰 The Snowball of Compound Interest</li>
              <li>📈 Why Markets Rise Over Time</li>
              <li>🌱 How Saving Early Grows Faster</li>
              <li>💳 The Debt Domino Effect</li>
              <li>🧠 Psychology of Spending</li>
              <li>🏦 How Banks Create Money</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* CORE SECTIONS */}
      <section
        id="stories"
        className="mx-auto max-w-7xl px-4 py-6 space-y-4 leading-relaxed text-emerald-800"
      >
        <h2 className="text-2xl font-bold text-emerald-900">
          Finance Explained Through Stories
        </h2>
        <p>
          Stories make money concepts click. Each FinanceDoodles article turns
          abstract ideas like inflation, interest, and risk into memorable short
          stories and sketches you’ll actually understand.
        </p>
        <ul className="list-disc list-inside">
          <li>
            🌷 <strong>Tulip Mania</strong> – Lessons from the world’s first
            speculative bubble.
          </li>
          <li>
            🧩 <strong>The Pizza Analogy</strong> – How diversification spreads
            financial risk.
          </li>
          <li>
            🪙 <strong>The Time Traveler’s Dollar</strong> – Understanding
            inflation across decades.
          </li>
          <li>
            🚀 <strong>The Snowball Effect</strong> – How compound interest
            builds momentum.
          </li>
        </ul>
      </section>

      <section
        id="topics"
        className="mx-auto max-w-7xl px-4 py-6 space-y-4 leading-relaxed text-emerald-800"
      >
        <h2 className="text-2xl font-bold text-emerald-900">
          What You’ll Learn at FinanceDoodles
        </h2>
        <p>
          Each topic blends storytelling, analogies, and illustrations to make
          finance approachable for everyone:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            📘 Money Basics - What money represents and why it holds value
          </li>
          <li>📊 Investing Fundamentals - Risk, reward, and diversification</li>
          <li>
            💳 Debt and Credit - How borrowing works and its long-term impact
          </li>
          <li>💰 Compound Interest - Why small savings grow exponentially</li>
          <li>
            🧠 Behavioral Finance - How emotions influence financial choices
          </li>
        </ul>
      </section>

      {/* SEO CONTENT: Understanding Money and Behavior */}
      <section
        id="finance-behavior"
        className="mx-auto max-w-7xl px-4 py-8 space-y-5 leading-relaxed text-emerald-800"
      >
        <h2 className="text-2xl font-bold text-emerald-900">
          Understanding Money: Behavior, Emotion, and Everyday Choices
        </h2>
        <p>
          Finance isn’t only about numbers , it’s about behavior. Every
          financial decision we make, from saving to spending, is shaped by
          psychology and habit. At <strong>FinanceDoodles</strong>, we believe
          understanding
          <em>why</em> people make certain money choices is the foundation for
          learning how finance truly works.
        </p>
        <p>
          Studies in <strong>behavioral finance</strong> show that emotions like
          fear, excitement, and overconfidence often override logic. Investors
          chase trends when markets rise and panic-sell when prices fall. Savers
          procrastinate because instant gratification feels better than
          long-term reward. Recognizing these patterns doesn’t require an
          economics degree , just awareness.
        </p>
        <p>
          FinanceDoodles breaks these behaviors into stories you can see.
          Instead of reading about “risk aversion,” you might see a doodle of
          someone holding a melting ice cube, realizing value slips away when
          they do nothing. These visual metaphors make money principles click,
          building intuition instead of anxiety.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            🧠 Learn how emotions influence saving and investing decisions
          </li>
          <li>
            💳 Understand the psychology of spending and “mental accounting”
          </li>
          <li>
            🏦 Discover why long-term patience beats short-term prediction
          </li>
          <li>
            📉 See how fear and bias distort market behavior through simple
            analogies
          </li>
        </ul>
        <p>
          The goal isn’t to eliminate emotion , it’s to understand it. By
          linking numbers to stories and images, <strong>FinanceDoodles</strong>{" "}
          helps build <em>financial mindfulness</em> , the ability to notice how
          money decisions reflect personality, values, and habits.
        </p>
      </section>

      {/* SEO CONTENT: The Power of Time and Compound Growth */}
      <section
        id="compound-growth"
        className="mx-auto max-w-7xl px-4 py-8 space-y-5 leading-relaxed text-emerald-800"
      >
        <h2 className="text-2xl font-bold text-emerald-900">
          The Power of Time: How Compound Growth Shapes Wealth
        </h2>
        <p>
          One of the most important concepts in all of finance is
          <strong>compound interest</strong> , often called “the eighth wonder
          of the world.” At its core, compounding means your earnings start
          earning more earnings over time. A small seed grows into a tree not
          because it’s watered once, but because it’s watered consistently.
        </p>
        <p>
          FinanceDoodles uses the <strong>“Snowball Analogy”</strong> to explain
          this. Imagine rolling a small snowball down a hill. At first, it grows
          slowly, barely picking up extra snow. But the longer it rolls, the
          more surface it gains, and soon it expands exponentially. That’s how
          compounding works , time and consistency transform small efforts into
          major results.
        </p>
        <p>
          This idea applies to everything from saving and investing to learning
          itself. Each moment spent understanding a concept, every habit of
          setting something aside, adds to your long-term growth. You don’t need
          big leaps , you need steady motion.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>💰 Learn why early saving multiplies faster than late saving</li>
          <li>📈 Understand exponential growth through real-life analogies</li>
          <li>
            ⏳ See how consistency compounds across months, years, and decades
          </li>
          <li>
            🌱 Discover how patience, not prediction, drives long-term wealth
          </li>
        </ul>
        <p>
          In FinanceDoodles stories, compound interest becomes more than math ,
          it’s a metaphor for progress in life. Whether you’re growing money,
          skills, or habits, small consistent inputs create exponential
          outcomes. The key is to start small, stay steady, and let time do the
          heavy lifting.
        </p>
        <p>
          To visualize this, one of our most-read doodles shows two characters:
          one plants a tree today, and one plans to “do it later.” Years pass.
          The first sits under shade; the second still looks for sunlight.
          That’s the compounding effect , invisible today, undeniable tomorrow.
        </p>
      </section>

      {/* SEO CONTENT: Visual Learning and Financial Literacy */}
      <section
        id="visual-learning"
        className="mx-auto max-w-7xl px-4 py-8 space-y-5 leading-relaxed text-emerald-800"
      >
        <h2 className="text-2xl font-bold text-emerald-900">
          Financial Literacy Through Visual Learning
        </h2>
        <p>
          FinanceDoodles is built on one principle: people remember what they
          can
          <strong>see</strong>. Financial literacy shouldn’t feel like decoding
          a spreadsheet , it should feel like understanding a story. Through
          doodles, infographics, and relatable analogies, we transform financial
          concepts into visual experiences.
        </p>
        <p>
          Studies show that learners retain up to 80% more information when
          visuals are paired with text. That’s why every FinanceDoodles post
          uses minimal jargon and maximum clarity. You’ll find hand-drawn
          visuals that break down ideas like inflation, compounding, budgeting,
          and debt into familiar images: balloons for inflation, buckets for
          budgeting, and snowballs for growth.
        </p>
        <p>
          The goal isn’t to memorize definitions , it’s to{" "}
          <em>understand relationships</em>. What happens when interest rates
          rise? Why do prices go up when supply falls? How can patience
          outperform prediction in investing? Visual metaphors help answer these
          questions faster than formulas ever could.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>📚 Build financial literacy through pictures and stories</li>
          <li>🖊️ Simplify economics with clean, relatable doodles</li>
          <li>💬 Retain information longer using analogy-based teaching</li>
          <li>🌎 Connect real-world finance with creativity and learning</li>
        </ul>
        <p>
          Financial literacy is not about knowing everything , it’s about seeing
          how pieces fit together. A person who can visualize how money flows,
          grows, and changes can make better decisions without needing complex
          formulas. That’s what <strong>FinanceDoodles</strong> aims to teach.
        </p>
        <p>
          By combining <strong>storytelling psychology</strong> with visual
          design, FinanceDoodles helps readers across all ages rediscover
          finance as something enjoyable, artistic, and practical. When money is
          drawn clearly, understanding follows naturally.
        </p>
      </section>

      {/* SEO CONTENT: Why Stories Matter in Financial Learning */}
      <section
        id="finance-stories"
        className="mx-auto max-w-7xl px-4 py-8 space-y-5 leading-relaxed text-emerald-800"
      >
        <h2 className="text-2xl font-bold text-emerald-900">
          Why Stories Matter in Financial Learning
        </h2>
        <p>
          Humans remember stories far longer than statistics. Before
          spreadsheets and charts existed, we passed knowledge through parables
          and analogies.
          <strong>FinanceDoodles</strong> continues that tradition by explaining
          complex financial systems through short, engaging stories that
          resonate emotionally and visually.
        </p>
        <p>
          When a child learns that a “seed becomes a tree” instead of hearing
          “interest grows over time,” the lesson sticks. When adults read about
          “The Ant and the Grasshopper” in an economic context, they instantly
          understand saving versus spending behavior. FinanceDoodles turns money
          into metaphor, because metaphors make meaning , not fear.
        </p>
        <p>
          Stories create mental models. When you read about a “Financial Garden”
          where savings grow and weeds of debt creep in if ignored, you’re
          building a mental framework stronger than memorizing rates. These
          narratives help replace financial anxiety with understanding.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>📖 Transform abstract finance into relatable tales</li>
          <li>🌍 Connect real-world economic history to modern lessons</li>
          <li>💡 Simplify decision-making through analogy-based thinking</li>
          <li>🎨 Make financial learning enjoyable across all ages</li>
        </ul>
        <p>
          Financial literacy doesn’t begin with numbers; it begins with empathy
          and imagination. Every story on <strong>FinanceDoodles</strong> is
          crafted to remind readers that money is a human invention, not a
          mystery , and like any invention, it can be understood through
          curiosity and creativity.
        </p>
      </section>

      {/* SEO CONTENT: Inflation, Value, and the Story of Money */}
      <section
        id="inflation-value"
        className="mx-auto max-w-7xl px-4 py-8 space-y-5 leading-relaxed text-emerald-800"
      >
        <h2 className="text-2xl font-bold text-emerald-900">
          Inflation, Value, and the Story of Money
        </h2>
        <p>
          Money is one of humanity’s oldest technologies , a shared story of
          trust. But what gives money its value? Why do prices rise over time?
          What does inflation really mean for everyday people? These are the
          timeless questions <strong>FinanceDoodles</strong> explores through
          stories, analogies, and visual models.
        </p>
        <p>
          Inflation, at its simplest, means that what a dollar buys today will
          buy slightly less tomorrow. But understanding <em>why</em> this
          happens requires more than numbers. Imagine a village where everyone
          suddenly doubles their gold coins overnight , the total money doubles,
          but the goods don’t. Prices rise not because the bread changed, but
          because the balance between money and goods shifted. That’s inflation
          in story form.
        </p>
        <p>
          FinanceDoodles often uses metaphors like “The Balloon and the Basket.”
          The balloon (prices) inflates when too much air (money supply) enters,
          and deflates when spending slows. Through these visuals, even children
          can understand how inflation changes purchasing power.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            💸 Learn what drives inflation and how it affects everyday life
          </li>
          <li>🥖 See value explained through relatable story analogies</li>
          <li>🏦 Understand why money’s worth is based on shared belief</li>
          <li>
            📉 Visualize economic balance using simple doodles and metaphors
          </li>
        </ul>
        <p>
          By simplifying the story of inflation, <strong>FinanceDoodles</strong>
          makes economic news less intimidating. Instead of panic headlines,
          readers gain insight. Inflation is no longer a buzzword , it becomes a
          familiar character in the story of money, one that can be observed,
          understood, and managed through awareness and learning.
        </p>
      </section>

      {/* SEO CONTENT: Building Financial Literacy as a Lifelong Skill */}
      <section
        id="financial-literacy"
        className="mx-auto max-w-7xl px-4 py-8 space-y-5 leading-relaxed text-emerald-800"
      >
        <h2 className="text-2xl font-bold text-emerald-900">
          Building Financial Literacy as a Lifelong Skill
        </h2>
        <p>
          Financial literacy isn’t just about understanding bank accounts or
          credit cards , it’s about seeing how every decision connects to a
          broader story of time, value, and choice.{" "}
          <strong>FinanceDoodles</strong>
          treats financial education as a creative skill that grows with you,
          just like language or art.
        </p>
        <p>
          Many people fear finance because it feels cold or mathematical. But
          the truth is, financial understanding is emotional and cultural. It’s
          about habits, patience, and perspective.{" "}
          <strong>FinanceDoodles</strong>
          bridges this gap by using storytelling and design thinking to make
          financial topics engaging, visual, and human-centered.
        </p>
        <p>
          A visually literate learner doesn’t just “know” that budgeting is
          important , they can see it. They imagine jars labeled “spend,”
          “save,” and “give.” They understand debt not as numbers but as
          invisible weight carried forward. This is how{" "}
          <em>conceptual learning</em> becomes intuitive understanding.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>📚 Learn through story-based repetition, not memorization</li>
          <li>
            🧭 Develop lifelong confidence with money through creative learning
          </li>
          <li>💬 Improve financial vocabulary with plain-language analogies</li>
          <li>
            🎯 See how behavior, planning, and time connect in every decision
          </li>
        </ul>
        <p>
          Financial literacy is not a single lesson , it’s a continuum. Whether
          you’re a student saving for the first time or an adult navigating
          investments, the same mental models apply. By breaking down fear and
          complexity, <strong>FinanceDoodles</strong> invites readers to learn
          at their own pace, one doodle and one story at a time.
        </p>
        <p>
          The result is financial empowerment without stress. Readers walk away
          not only knowing how money works, but feeling comfortable engaging
          with it , a key trait that separates confidence from confusion.
        </p>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="mx-auto max-w-7xl px-4 py-8 space-y-6 leading-relaxed text-emerald-800"
      >
        <h2 className="text-2xl font-bold text-emerald-900">
          Frequently Asked Questions
        </h2>
        <p>
          Everything you need to know about learning finance through creativity
          and storytelling.
        </p>

        <dl className="mt-6 space-y-6">
          <div>
            <dt className="font-semibold text-emerald-900">
              What is FinanceDoodles?
            </dt>
            <dd className="mt-1">
              FinanceDoodles is a creative education platform that explains
              financial concepts using analogies, doodles, and short stories for
              easier understanding.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Is FinanceDoodles financial advice?
            </dt>
            <dd className="mt-1">
              No. FinanceDoodles provides educational explanations and creative
              analogies only. It is not a source of personalized financial or
              investment advice.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              What topics does FinanceDoodles cover?
            </dt>
            <dd className="mt-1">
              Topics include saving, compound interest, credit, inflation,
              investing basics, behavioral finance, and money habits, all
              explained through visual storytelling.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Why use analogies for finance?
            </dt>
            <dd className="mt-1">
              Analogies make complex concepts relatable. FinanceDoodles
              translates financial terms into real-world stories and examples to
              make them memorable.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Who can use FinanceDoodles?
            </dt>
            <dd className="mt-1">
              Students, professionals, and lifelong learners, anyone who wants
              to understand how money works without reading technical textbooks.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Does FinanceDoodles teach investing?
            </dt>
            <dd className="mt-1">
              It explains investing fundamentals, risk, diversification,
              compounding, and long-term growth, in story format. It does not
              give financial advice.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Is the content beginner friendly?
            </dt>
            <dd className="mt-1">
              Yes. FinanceDoodles starts from basic money principles and
              gradually introduces more complex ideas with simple illustrations.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Does it cover financial psychology?
            </dt>
            <dd className="mt-1">
              Yes. Many stories explore emotional spending, saving habits, and
              how our brains respond to money, risk, and reward.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              What makes FinanceDoodles unique?
            </dt>
            <dd className="mt-1">
              It blends financial literacy with creative storytelling, making
              abstract ideas like compounding or inflation easy and enjoyable to
              grasp.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Are visuals and doodles part of every post?
            </dt>
            <dd className="mt-1">
              Yes. Each article uses simplified visuals, metaphors, or doodles
              to reinforce learning and memory retention.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Does FinanceDoodles have video lessons?
            </dt>
            <dd className="mt-1">
              Video explainers and animations will launch on the FinanceDoodles
              YouTube channel in 2030.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Is FinanceDoodles free?
            </dt>
            <dd className="mt-1">
              Yes. All articles are free to read. Future premium options may
              include printable visual guides or eBook collections.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Can I share FinanceDoodles content?
            </dt>
            <dd className="mt-1">
              Yes, sharing for educational purposes is welcome with credit to
              FinanceDoodles.com.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Will FinanceDoodles add calculators or tools?
            </dt>
            <dd className="mt-1">
              Yes. Planned interactive visual tools include a compound interest
              simulator and budgeting doodle sheet for visual learners. All
              tools are strictly educational and do not provide financial
              advice.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Does it discuss real-world finance history?
            </dt>
            <dd className="mt-1">
              Yes. Historical stories like Tulip Mania or the Dot-Com Bubble
              help explain recurring financial behaviors and psychology.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              How does FinanceDoodles stay unbiased?
            </dt>
            <dd className="mt-1">
              All explanations focus on universal principles, not opinions or
              financial recommendations. FinanceDoodles remains brand-neutral
              and educational.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Can teachers use FinanceDoodles in class?
            </dt>
            <dd className="mt-1">
              Yes. Educators may cite or display content in classrooms under
              educational fair use with credit to FinanceDoodles.com.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              Does it work for visual learners?
            </dt>
            <dd className="mt-1">
              Exactly. FinanceDoodles was built for visual and story-oriented
              learners who prefer creative explanations over complex formulas.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-emerald-900">
              When will FinanceDoodles launch its newsletter?
            </dt>
            <dd className="mt-1">
              The weekly newsletter launches in 2030 and features one
              illustrated financial story per week covering timeless money
              lessons.
            </dd>
          </div>
        </dl>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-emerald-200 bg-emerald-50/50 py-6 text-emerald-800">
        <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row justify-between gap-6 text-sm">
          <div>
            <h3 className="font-semibold text-emerald-900">
              About FinanceDoodles
            </h3>
            <p className="mt-1">
              Learn money the creative way - through visuals, analogies, and
              timeless financial stories that make sense to everyone.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-emerald-900">Explore</h3>
            <ul className="mt-1 space-y-1">
              <li>
                <a href="#stories" className="hover:underline">
                  Stories
                </a>
              </li>
              <li>
                <a href="#topics" className="hover:underline">
                  Topics
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:underline">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-emerald-600">
          © {new Date().getFullYear()} FinanceDoodles • Educational content
          only, not financial advice
        </p>
      </footer>
    </main>
  );
}
