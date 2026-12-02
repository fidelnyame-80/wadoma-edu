import Link from 'next/link';

export default function AdmissionsPreview() {
  return (
    <section id="admissions-options" className="wadoma-visit">
      <div className="shell wadoma-visit-inner">
        <div className="wadoma-visit-copy">
          <h2>See the school for yourself.</h2>
          <p>Walk through the learning spaces and bring your questions about classes, entry requirements and fees.</p>
          <Link href="/admissions/#enquiry" className="wadoma-visit-link">Enquire about a visit</Link>
        </div>
        <figure className="wadoma-visit-photo">
          <img src="/learning.webp" alt="Illustration of a teacher reading with pupils" width="768" height="512" loading="lazy" />
          <svg viewBox="0 0 144 78" aria-hidden="true" fill="none">
            <path d="M2 71C19 23 62 16 91 43c14 13 3 31-10 24-17-8 1-44 23-52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 6" />
            <path d="m119 2 23 7-21 13 1-9-3-11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </figure>
      </div>
    </section>
  );
}
