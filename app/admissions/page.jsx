import EnquiryForm from './enquiry-form';
import { school } from '../school';

export const metadata = { title: 'Admissions' };

export default function Admissions() {
  return (
    <main>
      <section className="admissions-hero">
        <div className="shell">
          <p className="eyebrow">Admissions</p>
          <h1>Begin your {school.name} journey.</h1>
          <p>Ask about a class, tuition and fees, or arranging a visit.</p>
          <a className="button" href="#enquiry">Start an enquiry</a>
        </div>
      </section>
      <div className="shell admissions-grid">
        <section id="enquiry" className="panel">
          <h2>Admissions enquiry</h2>
          <p className="muted">Use sample details to try the pilot. The school won’t receive this enquiry.</p>
          <EnquiryForm />
        </section>
        <aside className="guide">
          <h2>Before you apply</h2>
          <details><summary>How do I ask about a class?</summary><p>Choose your entry level and select Entry requirements.</p></details>
          <details><summary>How do I ask about fees?</summary><p>Choose Tuition and fees, then select the entry level you’re interested in.</p></details>
          <details><summary>Can I request a visit?</summary><p>Choose School visit and mention your preferred dates in the message.</p></details>
        </aside>
      </div>
    </main>
  );
}
