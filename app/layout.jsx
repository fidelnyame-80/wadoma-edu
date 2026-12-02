import Navbar from './home/Navbar';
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
        <Navbar />
        {children}
        <footer className="shell">{school.name} · School website pilot</footer>
      </body>
    </html>
  );
}
