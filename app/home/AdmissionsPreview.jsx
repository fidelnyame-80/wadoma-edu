import Link from 'next/link';

export default function AdmissionsPreview() {
  return (
    <section id="admissions-options" className="scroll-mt-24 bg-[#f8faff] py-10 sm:py-16">
      <div className="shell grid items-center gap-7 md:grid-cols-2 md:gap-12">
        <div className="relative isolate">
          <svg viewBox="0 0 210 110" className="pointer-events-none absolute -right-3 -top-6 -z-10 w-32 text-blue-200" fill="none" aria-hidden="true">
            <path d="M12 15c37 59 65 65 92 34 22-26 50-20 94 45" stroke="currentColor" strokeWidth="2" strokeDasharray="7 7" strokeLinecap="round" />
          </svg>
          <h2>Come see Wadoma for yourself.</h2>
          <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
            Interested in joining Wadoma? Send the admissions team your child’s intended entry level and let them know you’d like to visit.
          </p>
          <Link href="/admissions/#enquiry" className="button mt-5">Enquire about a visit</Link>
        </div>
        <img src="/learning.webp" alt="Illustration of pupils reading with a teacher" loading="lazy" className="aspect-[16/9] w-full rounded-xl object-cover" />
      </div>
    </section>
  );
}
