import Link from "next/link";

const courses = [
  {
    title: "CS50: Introduction to Computer Science",
    provider: "Harvard University",
    level: "Beginner",
    length: "12 weeks",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
    tone: "violet",
    mark: "CS",
  },
  {
    title: "Google Data Analytics",
    provider: "Google",
    level: "Beginner",
    length: "6 months",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
    tone: "lime",
    mark: "DA",
  },
  {
    title: "Responsive Web Design",
    provider: "freeCodeCamp",
    level: "Beginner",
    length: "300 hours",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
    tone: "coral",
    mark: "WD",
  },
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 2.5c2.5 9.2 4.8 11.5 17.5 17.5C24.8 25.8 22.5 28.1 20 37.5 17.5 28.1 15.2 25.8 2.5 20 15.2 14 17.5 11.7 20 2.5Z"
        fill="currentColor"
      />
      <circle cx="33.5" cy="7" r="2.5" fill="currentColor" />
    </svg>
  );
}

function DiagonalArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 15 15 5M6 5h9v9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="landing-page">
      <header className="landing-nav">
        <nav className="landing-nav-inner" aria-label="Main navigation">
          <Link href="/" className="landing-brand" aria-label="QuestLearn home">
            <span className="brand-symbol">q<span>.</span></span>
            <span>questlearn</span>
          </Link>
          <div className="landing-nav-links">
            <Link href="/courses">Explore</Link>
            <Link href="#how-it-works">How it works</Link>
            <Link href="/login" className="nav-sign-in">Sign in</Link>
            <Link href="/sign-up" className="nav-cta">
              Start your quest <ArrowIcon />
            </Link>
          </div>
        </nav>
      </header>

      <section className="landing-hero">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="landing-container hero-layout">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" />
              A little progress, every day
            </div>
            <h1>
              Make your
              <br />
              <span>next move</span>
              <br />
              <em>count.</em>
            </h1>
            <p className="hero-description">
              Big goals are just small wins in a trench coat. Turn what you
              want to learn into a path you can actually follow.
            </p>
            <div className="hero-actions">
              <Link href="/sign-up" className="button-primary">
                Build my learning path <ArrowIcon />
              </Link>
              <Link href="/courses" className="button-text">
                Find your next skill <span><DiagonalArrowIcon /></span>
              </Link>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>J</span>
                <span>M</span>
                <span>A</span>
                <span>+</span>
              </div>
              <p><strong>Good things start small.</strong><br />Make today count.</p>
            </div>
          </div>

          <div className="hero-art" aria-label="A glimpse of the QuestLearn study dashboard">
            <div className="art-sunburst" aria-hidden="true">
              <SparkleIcon />
            </div>
            <div className="photo-frame">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=90"
                alt="Friends learning together around a table"
                width="1200"
                height="900"
                fetchPriority="high"
              />
              <div className="photo-shade" />
              <div className="photo-caption">
                <span className="live-dot" />
                YOUR NEXT CHAPTER
                <span className="caption-line" />
              </div>
            </div>

            <div className="floating-card progress-card">
              <div className="card-topline">
                <span className="mini-icon">✳</span>
                <span>YOUR WEEKLY QUEST</span>
                <span className="card-menu">•••</span>
              </div>
              <div className="progress-title">Creative coding</div>
              <div className="progress-detail">Day 04 <span>·</span> You’re on a roll</div>
              <div className="progress-track"><span /></div>
              <div className="progress-foot"><span>4 of 7 days</span><strong>57%</strong></div>
            </div>

            <div className="floating-card streak-card">
              <span className="streak-flame" aria-hidden="true">✦</span>
              <div><strong>5 day streak</strong><small>Little wins add up!</small></div>
              <span className="streak-sparkle" aria-hidden="true">✳</span>
            </div>

            <div className="art-sticker" aria-hidden="true">
              <span>LEARN</span>
              <SparkleIcon />
              <span>YOUR WAY</span>
            </div>
            <div className="art-doodle" aria-hidden="true">↗</div>
          </div>
        </div>

        <div className="hero-bottom-line">
          <div className="landing-container hero-bottom-inner">
            <span>LESS SCROLLING, MORE SKILLING</span>
            <span className="bottom-line-dash" />
            <span>YOUR PACE. YOUR PATH. YOUR QUEST.</span>
            <span className="hero-bottom-mark">✳</span>
          </div>
        </div>
      </section>

      <section className="partner-strip" aria-label="Featured learning providers">
        <div className="landing-container partner-inner">
          <p>GOOD PLACES TO<br />START LEARNING</p>
          <div className="partner-names" aria-label="Harvard, Google, freeCodeCamp, and University of Helsinki">
            <span className="partner-harvard">HARVARD</span>
            <span className="partner-google"><i />Google</span>
            <span className="partner-fcc">freeCodeCamp</span>
            <span className="partner-helsinki"><b>UH</b> HELSINKI</span>
          </div>
        </div>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="landing-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark-eyebrow"><span className="eyebrow-dot" />THE QUEST, SIMPLIFIED</div>
              <h2>Less “where do I start?”<br /><span>More “look how far I’ve come.”</span></h2>
            </div>
            <p>Learning should feel like an adventure, not another tab you forgot to close.</p>
          </div>
          <div className="steps-grid">
            <article className="step-card step-card-lilac">
              <div className="step-card-top"><span>01 / FIND YOUR FOCUS</span><span className="step-icon">◎</span></div>
              <div className="step-illustration focus-illustration" aria-hidden="true">
                <div className="focus-ring ring-one" /><div className="focus-ring ring-two" />
                <span className="focus-spark">✳</span><span className="focus-arrow">↗</span>
              </div>
              <h3>Pick a thing.<br /><em>Any thing.</em></h3>
              <p>Choose a skill, a course, or that “someday” goal. We’ll help make it feel doable.</p>
            </article>
            <article className="step-card step-card-yellow">
              <div className="step-card-top"><span>02 / GET YOUR GAME PLAN</span><span className="step-icon">↗</span></div>
              <div className="step-illustration path-illustration" aria-hidden="true">
                <span className="path-star star-a">✳</span><span className="path-star star-b">✦</span>
                <svg viewBox="0 0 280 140" fill="none"><path d="M8 106C52 106 48 32 97 32s42 78 90 78 36-72 85-72" stroke="currentColor" strokeWidth="3" strokeDasharray="7 8" /></svg>
                <span className="path-pin pin-a">1</span><span className="path-pin pin-b">2</span><span className="path-pin pin-c">3</span>
              </div>
              <h3>Small steps.<br /><em>Big energy.</em></h3>
              <p>Get a plan that breaks the big goal into tiny, satisfying daily wins.</p>
            </article>
            <article className="step-card step-card-peach">
              <div className="step-card-top"><span>03 / SHOW UP FOR YOU</span><span className="step-icon">✦</span></div>
              <div className="step-illustration wins-illustration" aria-hidden="true">
                <div className="win-orbit orbit-a" /><div className="win-orbit orbit-b" />
                <span className="win-center">✓</span><span className="win-confetti confetti-a">✳</span><span className="win-confetti confetti-b">✦</span>
              </div>
              <h3>Collect those<br /><em>little wins.</em></h3>
              <p>Track your progress, build a streak, and celebrate how much you’re growing.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="courses-section">
        <div className="landing-container">
          <div className="courses-heading">
            <div>
              <div className="eyebrow dark-eyebrow"><span className="eyebrow-dot" />A GOOD PLACE TO BEGIN</div>
              <h2>Curiosity looks<br /><em>good on you.</em></h2>
            </div>
            <Link href="/courses" className="button-outline">
              Browse all courses <ArrowIcon />
            </Link>
          </div>
          <div className="course-grid">
            {courses.map((course, index) => (
              <Link
                href="/courses"
                key={course.title}
                className={`course-card course-${course.tone}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="course-image">
                  <img src={course.image} alt="" width="900" height="600" loading="lazy" />
                  <span className="course-mark">{course.mark}</span>
                  <span className="course-arrow"><ArrowIcon /></span>
                </div>
                <div className="course-info">
                  <div className="course-provider">{course.provider}<span>·</span>{course.level}</div>
                  <h3>{course.title}</h3>
                  <div className="course-meta"><span><DiagonalArrowIcon /> A LITTLE AT A TIME</span><span>{course.length}</span></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-sticker" aria-hidden="true">YOU’VE<br />GOT THIS <span>✳</span></div>
        <div className="landing-container closing-inner">
          <div className="closing-sparkle" aria-hidden="true"><SparkleIcon /></div>
          <p className="eyebrow">YOUR NEXT CHAPTER IS WAITING</p>
          <h2>Start where you are.<br /><em>Go somewhere new.</em></h2>
          <p className="closing-copy">One curious click can change your whole direction.</p>
          <Link href="/sign-up" className="button-primary button-light">
            Start your quest <ArrowIcon />
          </Link>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-container footer-inner">
          <Link href="/" className="landing-brand footer-brand" aria-label="QuestLearn home">
            <span className="brand-symbol">q<span>.</span></span>
            <span>questlearn</span>
          </Link>
          <p>Made for all the things you’ve been meaning to learn.</p>
          <div><Link href="/courses">Explore</Link><Link href="/login">Sign in</Link><span>© 2026 QuestLearn</span></div>
        </div>
      </footer>
    </main>
  );
}
