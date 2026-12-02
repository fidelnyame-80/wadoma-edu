import Link from 'next/link';
import { ClipboardList, ReceiptText, CalendarDays } from 'lucide-react';

const options = [
  { title: 'Ask about a class', text: 'Choose an entry level and ask about places or entry requirements.', icon: ClipboardList },
  { title: 'Enquire about school fees', text: 'Ask for the fee details for your child’s intended class.', icon: ReceiptText },
  { title: 'Express interest in a visit', text: 'Tell the admissions team when you’d like to visit.', icon: CalendarDays },
];

export default function AdmissionsPreview() {
  return (
    <section id="admissions-options" className="relative isolate scroll-mt-24 overflow-hidden bg-[#f5f8ff] py-14 sm:py-20">
      <svg viewBox="0 0 210 110" className="pointer-events-none absolute right-0 top-0 -z-10 w-44 text-blue-200 sm:w-64" fill="none" aria-hidden="true">
        <path d="M12 15c37 59 65 65 92 34 22-26 50-20 94 45" stroke="currentColor" strokeWidth="2" strokeDasharray="7 7" strokeLinecap="round" />
        <path d="m149 21 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" stroke="currentColor" strokeWidth="2" />
      </svg>
      <div className="shell">
        <h2 className="max-w-[22ch]">What would you like to know before you apply?</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {options.map(({ title, text, icon: Icon }) => (
            <article key={title} className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
              <Icon aria-hidden="true" className="mb-4 size-7 text-blue-700" />
              <h3 className="text-xl font-bold leading-tight">{title}</h3>
              <p className="mt-2 text-base leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
        <Link href="/admissions/#enquiry" className="button mt-7">Start an admissions enquiry</Link>
      </div>
    </section>
  );
}
