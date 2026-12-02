import Link from 'next/link';
import Hero from './home/Hero';
import AdmissionsPreview from './home/AdmissionsPreview';

export default function Home() {
  return (
    <main>
      <Hero />
      <AdmissionsPreview />
      <Link className="button floating" href="/admissions/">Admissions</Link>
    </main>
  );
}
