import Link from 'next/link';
import { school } from './school';

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="shell hero-content">
          <p className="eyebrow">Welcome to {school.name}</p>
          <h1>A place to learn, grow and belong.</h1>
          <p>Get to know the school and take the first step towards joining our community.</p>
        </div>
        <span className="image-caption">Illustrative photo</span>
      </section>
      <section className="shell welcome">
        <div>
          <p className="eyebrow">Joining {school.name}</p>
          <h2>Planning your child’s next step?</h2>
        </div>
        <p>Visit Admissions to ask about a class, find out about fees, or enquire about a school visit.</p>
      </section>
      <Link className="button floating" href="/admissions/">Admissions</Link>
    </main>
  );
}
