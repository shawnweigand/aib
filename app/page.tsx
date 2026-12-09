import { BookingProvider, CtaButton } from "@/components/BookingModal";
import { Fragment } from "react";
import ScrollReveal from "@/components/ScrollReveal";

type Testimonial = {
  headline: React.ReactNode;
  quote: string;
  name: string;
  role: string;
  avatar?: string;
};

const gold = (t: string) => <span className="gold">{t}</span>;

const column1: Testimonial[] = [
  {
    headline: <>Weekend work {gold("done in 1 hour")}</>,
    quote:
      "Shawn is someone I've truly enjoyed working with. What impressed me most is that Shawn does not just identify opportunities, he follows through and delivers solutions that make a real difference.",
    name: "Mackensie",
    role: "The Estée Lauder Companies",
    avatar: "/img/mackensie.jpg",
  },
  {
    headline: <>[Outcome headline with a few {gold("key words")} in gold]</>,
    quote:
      "[Written testimonial 4: a longer story, three or four sentences, about where they started and what changed. This one can run longer than the others so the grid staggers.]",
    name: "Name",
    role: "Job title, Company",
  },
];
const column2: Testimonial[] = [
  {
    headline: <>{gold("Saved 8 hours")} per week</>,
    quote:
      "We automated our job onboarding, inventory and pipeline tracking, saving me at least 8 hours a week. I've used that time to tighten up our internal processes, respond to clients faster, and make sure no jobs fall through the cracks.",
    name: "Jenna",
    role: "Redmax Events",
    avatar: "/img/jenna.jpg",
  },
  {
    headline: <>[Outcome headline with a few {gold("key words")} in gold]</>,
    quote:
      "[Written testimonial 5: a longer story, three or four sentences, about what they'd tell someone on the fence. Longer text makes this card taller than its neighbors.]",
    name: "Name",
    role: "Job title, Company",
  },
];
const column3: Testimonial[] = [
  {
    headline: <>{gold("40 hires in 6 months")} for new leadership role</>,
    quote:
      "We built our Global Technology Center of Excellence faster than we thought possible. The hiring automation Shawn helped us build was a big reason why.",
    name: "Tami",
    role: "The Estée Lauder Companies",
    avatar: "/img/tami.jpg",
  },
  {
    headline: <>{gold("Validated")} AI business idea</>,
    quote:
      "He really understood what I needed and delivered exactly as discussed. He also suggested improvements I hadn't even thought about, which added extra value.",
    name: "Zubair",
    role: "FlowSecAI",
    avatar: "/img/zubair.jpg",
  },
];

function Card({ t }: { t: Testimonial }) {
  return (
    <div className="tcard">
      <div className="stars">★★★★★</div>
      <div className="tcard-head">{t.headline}</div>
      <div className="tcard-quote">&ldquo;{t.quote.replace(/^"|"$/g, "")}&rdquo;</div>
      <div className="tcard-author">
        {t.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.avatar} alt={t.name} className="avatar" />
        ) : (
          <div className="avatar avatar-initial">{t.name[0]}</div>
        )}
        <div>
          <div className="tcard-name">{t.name}</div>
          <div className="tcard-role">{t.role}</div>
        </div>
      </div>
    </div>
  );
}

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const DAY_HOURS = Array.from({ length: 12 }, (_, i) => i + 7); // 7 AM to 7 PM
const hourLabel = (h: number) => `${h % 12 === 0 ? 12 : h % 12}${h < 12 ? "a" : "p"}`;
const isWorkHour = (d: number, h: number) => h >= 9 && h < 17;

// Video testimonials (Vimeo video IDs). `portrait` videos are vertical (9:16).
type VideoTestimonial = {
  name: string;
  company: string;
  headline: React.ReactNode;
  vimeoId: string;
  portrait?: boolean;
};

const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    name: "Jack",
    company: "Ziff Davis",
    headline: <>{gold("Hours saved")} and gained {gold("AI career skills")}</>,
    vimeoId: "1253608266",
  },
  {
    name: "Jordan",
    company: "The Estée Lauder Companies",
    headline: <>Landed a {gold("full-time automation job")}</>,
    vimeoId: "1253996533",
    portrait: true,
  },
];

const YEAR_SPLIT = [
  { key: "sleep", label: "Sleeping", months: 4, pct: 33 },
  { key: "work", label: "Working", months: 3, pct: 22 },
  { key: "life", label: "Life admin", months: 2, pct: 15 },
  { key: "you", label: "For you", months: 3, pct: 30 },
];

const TERMINAL_LINES: { t: string; c?: string }[] = [
  { t: "$ npx create-ai-agent@latest --advanced" },
  { t: "✔ Installing 1,284 packages...", c: "dim" },
  { t: "$ python agent.py" },
  { t: "Traceback (most recent call last):", c: "err" },
  { t: '  File "agent.py", line 42, in <module>', c: "dim" },
  { t: "ModuleNotFoundError: No module named 'langchain_core'", c: "err" },
  { t: "$ pip install langchain_core" },
  { t: "ERROR: Failed building wheel for tokenizers", c: "err" },
  { t: '$ # hour 6 of my "quick weekend project"', c: "dim" },
];

const FAQS = [
  {
    q: "Do I need to be technical?",
    a: "No. If you can write an email, you can do this. We start from where you are, not from where an engineer would.",
  },
  {
    q: "Will this help me earn more?",
    a: "It can. When you automate the busywork, you get time back for higher-value work, and being the person who gets more done is what gets people promoted and paid more. Some also use the same skills to launch businesses of their own, by turning the workflows they built at their job into services, products and side income. That part is optional.",
  },
  {
    q: "What happens on the call?",
    a: "It's a conversation about your role, the work taking your time and what you'd automate first. You'll get honest feedback on whether this program is the right next step.",
  },
  {
    q: "Will I get guaranteed results?",
    a: "No one can promise that. Results depend on your role and the effort you put in. What we can promise is a clear plan and real support while you build it.",
  },
];

function VideoCard({ t }: { t: VideoTestimonial }) {
  return (
    <div className={t.portrait ? "vt portrait" : "vt"}>
      <div className="vt-media">
        <iframe
          src={`https://player.vimeo.com/video/${t.vimeoId}?dnt=1`}
          title={`${t.name}, ${t.company}`}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="vt-meta">
        <div className="vt-head">{t.headline}</div>
        <div className="vt-who">
          <span className="vt-name">{t.name}</span>
          <span className="vt-role">{t.company}</span>
        </div>
      </div>
    </div>
  );
}

function VideoPlaceholder({ label, sub, size, wide }: { label: string; sub: string; size: "lg" | "sm"; wide?: boolean }) {
  return (
    <div className={`video-ph video-ph-${size}${wide ? " video-ph-wide" : ""}`}>
      <div className="video-ph-icon">&#9654;</div>
      <div className="video-ph-label">{label}</div>
      <div className="video-ph-sub">{sub}</div>
    </div>
  );
}

export default function Page() {
  return (
    <BookingProvider>
    <ScrollReveal />
    <main>
      {/* Hero */}
      <section className="section">
        <div className="wrap" style={{ maxWidth: 831 }}>
          <div className="center">
            <span className="badge">For White-Collar Professionals with 5+ Years of Experience</span>
          </div>
          <h1 className="hero-title">
            Automate Your Work in <span className="hl">30 Days</span> with AI
          </h1>
          <p className="center hero-sub">
            You bought into years of corporate. Now it&rsquo;s time to buy your life back.
          </p>
        </div>
        <div className="wrap" style={{ maxWidth: 720, marginTop: 28 }}>
          {/* Replace with your YouTube embed */}
          <VideoPlaceholder
            size="lg"
            label="VSL GOES HERE"
            sub="Replace this block with your YouTube video embed"
          />
        </div>
        <div className="wrap center" style={{ maxWidth: 831, marginTop: 28 }}>
          <CtaButton />
          <p className="fineprint">Free to book. No pressure, no obligation.</p>
        </div>
      </section>

      {/* Social proof */}
      <section className="section alt">
        <div className="wrap">
          <h2 className="center">You&apos;re in good company</h2>
          <p className="center" style={{ marginBottom: 28 }}>
            Hear from professionals who put AI to work and got their time back.
          </p>
          <div className="video-grid">
            {VIDEO_TESTIMONIALS.map((t) => (
              <VideoCard key={t.vimeoId} t={t} />
            ))}
            {[3, 4, 5, 6].map((n) => (
              <VideoPlaceholder key={n} size="sm" wide={n === 3} label={`VIDEO TESTIMONIAL ${n}`} sub="Name, Job title" />
            ))}
          </div>
          <div className="tgrid">
            <div className="tcol">{column1.map((t, i) => <Card key={i} t={t} />)}</div>
            <div className="tcol">{column2.map((t, i) => <Card key={i} t={t} />)}</div>
            <div className="tcol">{column3.map((t, i) => <Card key={i} t={t} />)}</div>
          </div>
          <div className="center">
            <CtaButton />
          </div>
        </div>
      </section>

      {/* Problem (hidden for now: remove this comment wrapper to restore)
      <section className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2 className="center">
            You&apos;ve given corporate your years. Are you getting your <span className="hl">life back</span>?
          </h2>
          <p className="center">
            That&apos;s not a personal failure, <em>it&apos;s a missing system</em>.{" "}
            <strong className="strong">
              Most people use AI wrong. Build it around your work and hours of busywork disappear.
            </strong>
          </p>
        </div>
        <div className="wrap">
          <div className="week">
            <p className="year-title">Where your year goes</p>
            <div className="year-bar">
              {YEAR_SPLIT.map((y) => (
                <div className={`year-seg ${y.key}`} key={y.key} style={{ flexBasis: `${y.pct}%` }} />
              ))}
            </div>
            <div className="year-legend">
              {YEAR_SPLIT.map((y) => (
                <span key={y.key}>
                  <i className={`dot ${y.key}`} />
                  <b>{y.label}</b> {y.months} months
                </span>
              ))}
            </div>
            <div className="week-grid">
              <div />
              {WEEK_DAYS.map((d) => (
                <div className="week-day" key={d}>{d}</div>
              ))}
              {DAY_HOURS.map((h) => (
                <Fragment key={h}>
                  <div className="week-hour">{hourLabel(h)}</div>
                  {WEEK_DAYS.map((d, di) => (
                    <div
                      key={d}
                      className={isWorkHour(di, h) ? "week-cell work" : "week-cell"}
                      style={{ "--i": (h - 9) * 5 + di } as React.CSSProperties}
                    />
                  ))}
                </Fragment>
              ))}
            </div>
            <p className="week-cap">
              <span className="hl red">3 months</span> of your year, spent at work.
            </p>
          </div>
        </div>
        <div className="wrap" style={{ maxWidth: 700, marginTop: 56 }}>
          <div className="callout">
            <h3>AI isn&apos;t coming for the people who use it.</h3>
            <p>
              It&apos;s coming for the people who don&apos;t. Learn it first, and you&apos;re the one
              companies can&apos;t afford to lose.
            </p>
          </div>
        </div>
      </section>
      */}

      {/* Goals (hidden for now: remove this comment wrapper to restore)
      <section className="section alt">
        <div className="wrap">
          <h2 className="center">What would you do with the time back?</h2>
          <p className="center" style={{ marginBottom: 32 }}>
            Automating the busywork gives you room for what matters. Most people we work with want one of these three things.
          </p>
          <div className="cards3">
            <div className="card">
              <div className="icon">🕒&#xFE0E;</div>
              <h3>More hours for the people you love</h3>
              <p>
                Automate the repetitive work that eats your week, so you can close the laptop on time
                and spend those hours with the people you love.
              </p>
            </div>
            <div className="card">
              <div className="icon">🏆&#xFE0E;</div>
              <h3>More growth in your career</h3>
              <p>
                Your experience plus automation makes you the person who gets more done at a higher
                standard. That&apos;s who gets promoted, paid more, and offered new opportunities.
              </p>
            </div>
            <div className="card">
              <div className="icon">💡&#xFE0E;</div>
              <h3>More income built on what you know</h3>
              <p>
                The same AI skills that free up your time at work can power income of your own, built
                around what you&apos;ve spent years learning.
              </p>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* Roadmap (hidden for now: remove this comment wrapper to restore)
      <section className="section">
        <div className="wrap">
          <h2 className="center">Automated in <span className="hl">30 days</span>. Here&apos;s how.</h2>
          <p className="center" style={{ marginBottom: 32 }}>
            No technical background needed. In 30 days you go from doing the work to running the
            system that does it.
          </p>
          <div className="roadmap">
            <div className="rl rl1" />
            <div className="rl rl2" />
            <div className="step step1">
              <div className="rn" />
              <div className="rc">
                <svg className="rc-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
                <div className="rc-week">Week 1</div>
                <div className="rc-title">Find what to automate</div>
                <div className="rc-body">
                  We map your week and find the tasks that cost you the most time. Then we pick the
                  first ones where AI will make the biggest difference.
                </div>
              </div>
            </div>
            <div className="step step2">
              <div className="rn" />
              <div className="rc">
                <svg className="rc-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
                <div className="rc-week">Weeks 2 &amp; 3</div>
                <div className="rc-title">Build your automations</div>
                <div className="rc-body">
                  You build AI workflows around your actual job, not generic prompts that sound like
                  everyone else&apos;s.
                </div>
              </div>
            </div>
            <div className="step step3">
              <div className="rn" />
              <div className="rc">
                <svg className="rc-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>
                <div className="rc-week">Week 4+</div>
                <div className="rc-title">Put it to work</div>
                <div className="rc-body">
                  Run it on your real work and get the hours back. Then spend that time growing at your
                  job or building something of your own, with support while you do it.
                </div>
              </div>
            </div>
          </div>
          <div className="center" style={{ marginTop: 80 }}>
            <CtaButton />
          </div>
        </div>
      </section>
      */}

      {/* Wasted learning (hidden for now: remove this comment wrapper to restore)
      <section className="section alt">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2 className="center">
            Don&apos;t waste your <span className="hl">weekends</span> fighting a terminal
          </h2>
          <p className="center">
            Most people teach themselves AI the hard way: vibe-coding something too technical and losing
            hours to errors they don&apos;t understand.
          </p>
          <div className="terminal" aria-hidden="true">
            <div className="terminal-bar">
              <i /><i /><i />
              <span>zsh — weekend-project</span>
            </div>
            <div className="terminal-body">
              {TERMINAL_LINES.map((l, i) => (
                <div className={`tl ${l.c ?? ""}`} style={{ "--n": i } as React.CSSProperties} key={i}>
                  {l.t}
                </div>
              ))}
              <div className="tl" style={{ "--n": TERMINAL_LINES.length } as React.CSSProperties}>
                $ <span className="cursor" />
              </div>
            </div>
          </div>
          <p className="center" style={{ marginTop: 28 }}>
            <strong className="strong">
              You don&apos;t need to code. You need to automate the work you already know.
            </strong>
          </p>
        </div>
      </section>
      */}

      {/* Fit */}
      <section className="section">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <h2 className="center" style={{ marginBottom: 28 }}>Is this a fit?</h2>
          <div className="cards2">
            <div className="card">
              <h4>This is for you if you</h4>
              <ul>
                <li>Have 5+ years of experience in a corporate or white-collar role</li>
                <li>Feel buried in repetitive work that keeps you at your desk too long</li>
                <li>Want to use AI to automate it, not just play with it</li>
                <li>Are ready to put in focused effort for 30 days</li>
              </ul>
            </div>
            <div className="card">
              <h4>This is not for you if you</h4>
              <ul>
                <li>Are looking for a get-rich-quick shortcut</li>
                <li>Want to be handed results without doing the work</li>
                <li>Are just curious about AI with no goal in mind</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call CTA */}
      <section className="section alt">
        <div className="wrap center" style={{ maxWidth: 700 }}>
          <h2>Start with a <span className="hl">free strategy call</span></h2>
          <p style={{ marginBottom: 16 }}>
            On the call, we&apos;ll look at your role, the work eating your time, and what you could
            automate in the next 30 days. If AI Breakthrough looks like a good fit, we&apos;ll talk
            about next steps. If it doesn&apos;t, you&apos;ll still leave with a clearer picture.
          </p>
          <div style={{ marginTop: 16 }}>
            <CtaButton />
          </div>
        </div>
        <div className="wrap photos" style={{ marginTop: 56 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="photo photo-left"
            src="/img/training-in-person.jpg"
            alt="Leading an in-person Claude training session with a team"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="photo photo-right"
            src="/img/training-virtual.jpg"
            alt="Teaching a live virtual session with 20+ attendees"
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="wrap" style={{ maxWidth: 700 }}>
          <h2 className="center" style={{ marginBottom: 24 }}>Questions, answered</h2>
          <div className="faq">
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="section alt">
        <div className="wrap center" style={{ maxWidth: 700 }}>
          <h2>Your life is <span className="hl">worth more</span> than the busywork.</h2>
          <p style={{ marginBottom: 24 }}>Take 45 minutes to see what you could automate in the next 30 days.</p>
          <CtaButton />
        </div>
      </section>
    </main>
    </BookingProvider>
  );
}
