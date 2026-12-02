import Link from 'next/link';

export default function Hero() {
  return (
    <section id="welcome" className="relative isolate flex min-h-[23rem] scroll-mt-24 items-center overflow-hidden bg-[#061a34] text-white sm:min-h-[35rem]">
      <img
        src="/school-life.webp"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061a34] via-[#061a34]/85 to-[#061a34]/50" />
      <div className="shell py-10 sm:py-20">
        <h1 className="max-w-[15ch] text-[clamp(2.6rem,8vw,5rem)] leading-[1.03]">Welcome to Wadoma</h1>
        <p className="mt-5 max-w-[32rem] text-base leading-7 text-blue-50 sm:text-lg">
          Looking for a place for your child? Ask about entry requirements, school fees, or arranging a visit.
        </p>
        <Link href="/admissions/" className="button mt-6 min-h-12 bg-blue-600 px-6 hover:bg-blue-700">
          Explore Admissions
        </Link>
      </div>
    </section>
  );
}
