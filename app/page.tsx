import { BookingProvider, CtaButton } from "@/components/BookingModal";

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
    headline: <>{gold("Validated")} AI business idea</>,
    quote:
      "He really understood what I needed and delivered exactly as discussed. He also suggested improvements I hadn't even thought about, which added extra value.",
    name: "Zubair",
    role: "FlowSecAI",
    avatar: "/img/zubair.jpg",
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
    headline: <>[Outcome headline with a few {gold("key words")} in gold]</>,
    quote: "[Written testimonial 6: a short one-liner.]",
    name: "Name",
    role: "Job title, Company",
  },
  {
    headline: <>{gold("40 hires in 6 months")} for new leadership role</>,
    quote:
      "We built our Global Technology Center of Excellence faster than we thought possible. The hiring automation Shawn helped us build was a big reason why.",
    name: "Tami",
    role: "The Estée Lauder Companies",
    avatar: "/img/tami.jpg",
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

function VideoPlaceholder({ label, sub, size }: { label: string; sub: string; size: "lg" | "sm" }) {
  return (
    <div className={`video-ph video-ph-${size}`}>
      <div className="video-ph-icon">&#9654;</div>
      <div className="video-ph-label">{label}</div>
      <div className="video-ph-sub">{sub}</div>
    </div>
  );
}

export default function Page() {
  return (
    <BookingProvider>
    <main>
      {/* Hero */}
      <section className="section hero">
        <div className="wrap" style={{ maxWidth: 831 }}>
          <div className="center">
            <span className="badge">✦ AI Breakthrough &nbsp;|&nbsp; For white-collar professionals</span>
          </div>
          <h1 className="hero-title">
            You already have the talent.
            <br />
            <em className="gold">AI gives you the time and room to use it.</em>
          </h1>
          <p className="center hero-sub">
            AI Breakthrough helps skilled 9-to-5 professionals use AI to get hours back at work,
            grow in their career, and, if they want, build something of their own on the side.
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
            Hear from professionals who put AI to work in their own lives.
          </p>
          <div className="video-grid">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <VideoPlaceholder key={n} size="sm" label={`VIDEO TESTIMONIAL ${n}`} sub="Name, Job title" />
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

      {/* Problem */}
      <section className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2 className="center">
            You&apos;re using AI. Is it giving you your <em>best life</em>?
          </h2>
          <p className="center">
            Most people open a chat window, get a decent answer, and go back to the same long days.
            Nobody showed you how to point AI at your actual job and goals.
          </p>
          <p className="center">
            That&apos;s not a personal failing, <em>it&apos;s a missing system</em>.{" "}
            <strong className="strong">AI works best when it&apos;s built around you.</strong>
          </p>
        </div>
        <div className="wrap photos">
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

      {/* Goals */}
      <section className="section alt">
        <div className="wrap">
          <h2 className="center">Where do you want AI to take you?</h2>
          <p className="center" style={{ marginBottom: 32 }}>
            Everyone starts in a different place. Most people we work with want one of these three things.
          </p>
          <div className="cards3">
            <div className="card">
              <div className="icon">🕒&#xFE0E;</div>
              <h3>More time for the people you love</h3>
              <p>
                Automate the repetitive work that eats your week, so you can close the laptop on time
                and be present with friends and family.
              </p>
            </div>
            <div className="card">
              <div className="icon">🏆&#xFE0E;</div>
              <h3>More growth in your career</h3>
              <p>
                Become the person who gets more done with better quality. That&apos;s the kind of person
                who gets promoted, paid more, and limitless new job opportunities.
              </p>
            </div>
            <div className="card">
              <div className="icon">💡&#xFE0E;</div>
              <h3>An income of your own</h3>
              <p>
                The same AI skills that free up your time at work can also power a side income, built
                around what you already know.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section">
        <div className="wrap">
          <h2 className="center">One skill set. Three ways to use it.</h2>
          <p className="center" style={{ marginBottom: 32 }}>
            You don&apos;t need to learn a different toolkit for each goal. Learn it once, then point it
            where you want.
          </p>
          <div className="roadmap">
            <div className="rl rl1" />
            <div className="rl rl2" />
            <div className="step step1">
              <div className="rn">1</div>
              <div className="rc">
                <div className="rc-title">Find your direction</div>
                <div className="rc-body">
                  We start with you: your role, your strengths and what you want more of. Then we pick the
                  places where AI will make the biggest difference.
                </div>
              </div>
            </div>
            <div className="step step2">
              <div className="rn">2</div>
              <div className="rc">
                <div className="rc-title">Build your system</div>
                <div className="rc-body">
                  You set up AI workflows that fit how you actually work, not generic prompts that sound
                  like everyone else&apos;s.
                </div>
              </div>
            </div>
            <div className="step step3">
              <div className="rn">3</div>
              <div className="rc">
                <div className="rc-title">Put it to work</div>
                <div className="rc-body">
                  Use it to free up time, show visible results at your job, or start something on the side,
                  with support while you do it.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fit */}
      <section className="section alt">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <h2 className="center" style={{ marginBottom: 28 }}>Is this a fit?</h2>
          <div className="cards2">
            <div className="card">
              <h4>This is for you if you</h4>
              <ul>
                <li>Work a skilled office job and have real experience in your field</li>
                <li>Feel you&apos;re capable of more than your current days allow</li>
                <li>Want AI to work for you, not just to play with it</li>
                <li>Are ready to put in focused effort</li>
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
      <section className="section">
        <div className="wrap center" style={{ maxWidth: 700 }}>
          <h2>Start with a free strategy call</h2>
          <p style={{ marginBottom: 16 }}>
            On the call, we&apos;ll look at where you are, where you want to go, and where AI can help
            you most. If AI Breakthrough looks like a good fit, we&apos;ll talk about next steps. If it
            doesn&apos;t, you&apos;ll still leave with a clearer picture.
          </p>
          <div style={{ marginTop: 16 }}>
            <CtaButton />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section alt">
        <div className="wrap" style={{ maxWidth: 700 }}>
          <h2 className="center" style={{ marginBottom: 24 }}>Questions, answered</h2>
          <h4>Do I need to be technical?</h4>
          <p>No. If you can write an email, you can do this. We start from where you are, not from where an engineer would.</p>
          <h4>I&apos;m not sure I want to start a business. Is this still for me?</h4>
          <p>Yes. Many people join just to get time back at work or to grow in their current role. The side income is optional.</p>
          <h4>What happens on the call?</h4>
          <p>It&apos;s a conversation about your role, your goals and what&apos;s getting in the way. You&apos;ll get honest feedback on whether this program is the right next step.</p>
          <h4>Will I get guaranteed results?</h4>
          <p>No one can promise that. Results depend on your situation and the effort you put in. What we can promise is a clear plan and real support while you work it.</p>
        </div>
      </section>

      {/* Closing */}
      <section className="section">
        <div className="wrap center" style={{ maxWidth: 700 }}>
          <h2>Your best self is a conversation away.</h2>
          <p style={{ marginBottom: 24 }}>Take 45 minutes to figure out what AI could change for you.</p>
          <CtaButton />
        </div>
      </section>
    </main>
    </BookingProvider>
  );
}
