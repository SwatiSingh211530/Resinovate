import { Link } from 'react-router-dom';
import AnimateIn from '../components/AnimateIn';

const points = [
  {
    title: 'Founded 2024 — Resilience with Innovation',
    desc: 'Resinovate combines creative design, robust development, and high-quality technology solutions to add measurable business value.',
  },
  {
    title: 'Core values',
    desc: 'Sustainability, Honesty, Integrity, Ethics, Innovation, Authenticity, Leadership & Strength.',
  },
  {
    title: 'Global onsite–offshore delivery',
    desc: 'Delivery experience across India, North America, Germany, UK, USA, and UAE to match your needs and timelines.',
  },
  {
    title: 'Industry expertise & partnerships',
    desc: 'Experience across Automobile, Manufacturing, Software, Media, and Tax & Revenue domains; proven delivery with global brands.',
  },
];

export default function WhyChooseUs() {
  return (
    <>
      <section className="bg-gradient-to-br from-[var(--brand)] to-slate-800 text-white py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Why Choose Us</h1>
            <p className="text-gray-200 text-sm sm:text-base lg:text-lg max-w-2xl">
              What sets us apart – experience, delivery, and a commitment to your success.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-[var(--brand)]/5 to-[var(--accent)]/5 relative overflow-hidden">
        <div className="hidden sm:block absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-[var(--brand)]/10 rounded-full blur-3xl -ml-32 sm:-ml-48 -mt-32 sm:-mt-48" />
        <div className="hidden sm:block absolute bottom-0 right-0 w-56 sm:w-80 h-56 sm:h-80 bg-[var(--accent)]/15 rounded-full blur-3xl -mr-28 sm:-mr-40 -mb-28 sm:-mb-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateIn animation="fade-in-up">
            <p className="text-black text-sm sm:text-base lg:text-lg max-w-2xl mb-8 sm:mb-12">
              We combine deep domain expertise with a client-first, quality-driven approach — so you get solutions that last.
            </p>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {points.map((p, i) => (
              <AnimateIn key={p.title} animation="fade-in-up" delay={80 + i * 80}>
                <div className="card p-4 sm:p-6 lg:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6 h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] text-white flex items-center justify-center font-display font-bold shrink-0 transition-all duration-300 group-hover:scale-125 group-hover:shadow-lg text-sm sm:text-base">
                    {i + 1}
                  </div>
                  <div>
                    <h2 className="font-display font-semibold text-[var(--brand)] text-base sm:text-lg mb-1 sm:mb-2 group-hover:text-[var(--accent)] transition-colors duration-300">{p.title}</h2>
                    <p className="text-black opacity-90 text-sm sm:text-base">{p.desc}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
          <AnimateIn animation="fade-in-up" className="mt-8 sm:mt-12 text-center">
            <Link to="/contact" className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-[var(--brand)] to-[var(--accent)] hover:shadow-xl transition-all duration-300 hover:scale-105 uppercase tracking-wide text-sm sm:text-base touch-target">
              Get In Touch
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
