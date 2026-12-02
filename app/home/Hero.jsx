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
      <div className="shell wadoma-welcome-inner">
        <div className="wadoma-welcome-copy">
          <h1>Welcome to <em>Wadoma.</em></h1>
          <p>Find out how to join Wadoma, from choosing a class to arranging a school visit.</p>
          <Link href="/admissions/" className="button wadoma-hero-action">Explore admissions</Link>
        </div>
      </div>
    </section>
  );
}
