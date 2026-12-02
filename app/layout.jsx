import Link from 'next/link';
import { school } from './school';
import './globals.css';

export const metadata = {
  title: { default: school.name, template: '%s | ' + school.name },
  description: 'Explore admissions at ' + school.name + '.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="mast">
          <div className="shell header-inner">
            <Link href="/" className="brand">
              <span className="crest" aria-hidden="true">{school.initials}</span>
              {school.name}
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/">Home</Link>
              <Link href="/admissions/">Admissions</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="shell">{school.name} · School website pilot</footer>
      </body>
    </html>
  );
}
