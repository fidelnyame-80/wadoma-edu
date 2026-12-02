import Link from 'next/link';
import Hero from './home/Hero';
import Intro from './home/Intro';
import LearningEnvironment from './home/LearningEnvironment';
import AcademicFlip from './home/AcademicFlip';
import SchoolNews from './home/SchoolNews';
import Testimonials from './home/Testimonials';

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <LearningEnvironment />
      <AcademicFlip />
      <SchoolNews />
      <Testimonials />
      <Link className="button floating" href="/admissions/">Admissions</Link>
    </main>
  );
}
