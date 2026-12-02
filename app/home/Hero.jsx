import Link from 'next/link';

export default function Hero() {
  return (
    <section id="welcome" className="wadoma-welcome">
      <img
        className="wadoma-welcome-photo"
        src="/school-life.webp"
        alt=""
        fetchPriority="high"
      />
      <svg className="wadoma-welcome-art" viewBox="0 0 400 240" fill="none" aria-hidden="true">
        <path className="wadoma-flight-trail" d="M5 222C92 226 121 201 111 161c-8-35-57-27-58 2-1 44 109 39 188-30 36-32 55-59 109-70" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 10" />
        <g className="wadoma-paper-plane" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="m339 62 47-30-20 48-9-15-18-3Z" />
          <path d="m357 65 29-33m-29 33 1 13 8-7" />
        </g>
        <path className="wadoma-art-star" d="M275 31v24m-12-12h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="shell wadoma-welcome-inner">
        <div className="wadoma-welcome-copy">
          <h1>Welcome to <em>Wadoma.</em></h1>
          <p>We’re glad you’re here. Admissions are open, and we’d love to hear from your family.</p>
          <Link href="/admissions/" className="button wadoma-hero-action">Explore admissions</Link>
        </div>
      </div>
    </section>
  );
}
