import Link from 'next/link';
import Hero from './home/Hero';
import AdmissionsPreview from './home/AdmissionsPreview';
import SchoolNews from './home/SchoolNews';
import Testimonials from './home/Testimonials';

export default function Home() {
  return (
    <main>
      <Hero />
      <AdmissionsPreview />
      <SchoolNews />
      <Testimonials />
      <Link className="button floating" href="/admissions/">Admissions</Link>
    </main>
  );
}
