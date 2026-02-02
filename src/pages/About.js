import AnimateIn from '../components/AnimateIn';

// Use your image: add business-colleagues-at-work-office-laptop-emotions-finance-photo.jpg to public/images/
const ABOUT_IMAGE = '/images/business-colleagues-at-work-office-laptop-emotions-finance-photo.jpg';
const ABOUT_HERO_IMAGE = 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&q=80';

const values = [
  { title: 'Sustainability', desc: 'We build solutions and practices that last – for your business and the environment.' },
  { title: 'Integrity', desc: 'We conduct business with unwavering honesty and the highest ethical standards.' },
  { title: 'Ethical Innovation', desc: 'We innovate responsibly, putting people and trust at the center.' },
  { title: 'Authenticity', desc: 'We are genuine in our commitments and transparent in our delivery.' },
];

export default function About() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-[var(--brand)] to-slate-800 text-white py-12 sm:py-16 lg:py-20 overflow-hidden min-h-[280px] sm:min-h-[320px] lg:min-h-[380px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src={ABOUT_HERO_IMAGE}
            alt="About Us"
            className="w-full h-full object-cover opacity-30"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand)]/95 via-slate-800/90 to-[var(--brand)]/95" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimateIn animation="fade-in-up">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">About Us</h1>
            <p className="text-gray-100 text-sm sm:text-base lg:text-lg max-w-2xl">
              Our story, vision, and the values that drive every decision we make.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-12 sm:mb-16 lg:mb-20">
            <AnimateIn animation="fade-in-up">
              <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                <p className="text-[var(--brand)] font-semibold text-xs sm:text-sm uppercase tracking-wider">Who We Are</p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-black">Company Overview</h2>
              </div>
              <p className="text-black text-base sm:text-lg leading-relaxed max-w-3xl">
                Founded in 2024, Resinovate is an IT Software Development and SAP Consulting firm built on resilience and innovation. We combine deep technical expertise with a client-first approach to deliver SAP, ERP, AMS, and testing solutions that help organizations thrive.
              </p>
              <p className="text-black/80 text-base sm:text-lg leading-relaxed mt-4 sm:mt-6 max-w-3xl">
                We focus on efficient, scalable, high-quality solutions that drive operational excellence and sustainable growth for mid-sized businesses across diverse industries.
              </p>
            </AnimateIn>
            <AnimateIn animation="slide-in-right" delay={100}>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={ABOUT_IMAGE}
                  alt="Business colleagues at work – office, laptop, SAP Consulting"
                  className="w-full h-56 sm:h-64 lg:h-80 object-cover"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80'; e.target.onerror = null; }}
                />
              </div>
            </AnimateIn>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            <AnimateIn animation="fade-in-up" delay={0}>
              <div className="card p-6 sm:p-8 lg:p-10 h-full border-l-4" style={{ borderLeftColor: 'var(--brand)' }}>
                <h3 className="font-display font-bold text-[var(--brand)] text-xl sm:text-2xl mb-3 sm:mb-4">Our Mission</h3>
                <p className="text-black leading-relaxed text-sm sm:text-base">
                  To empower businesses through innovative IT and SAP solutions, delivering smart, seamless, and resilient experiences with an unwavering commitment to quality and excellence.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn animation="fade-in-up" delay={100}>
              <div className="card p-6 sm:p-8 lg:p-10 h-full border-l-4" style={{ borderLeftColor: 'var(--brand)' }}>
                <h3 className="font-display font-bold text-[var(--brand)] text-xl sm:text-2xl mb-3 sm:mb-4">Our Vision</h3>
                <p className="text-black leading-relaxed text-sm sm:text-base">
                  To be a trusted force in IT and SAP consultancy, where businesses achieve resilience through innovation, and where every engagement leaves a lasting, positive impact on their operations and growth.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-white via-[var(--brand)]/5 to-[var(--accent)]/5 relative overflow-hidden">
        <div className="hidden sm:block absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[var(--accent)]/15 rounded-full blur-3xl -mr-32 sm:-mr-48 -mt-32 sm:-mt-48" />
        <div className="hidden sm:block absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-[var(--brand)]/20 rounded-full blur-3xl -ml-32 sm:-ml-48 -mb-32 sm:-mb-48" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateIn animation="fade-in-up">
            <div className="space-y-2 mb-8 sm:mb-12">
              <p className="text-[var(--brand)] font-semibold text-xs sm:text-sm uppercase tracking-wider">Our Foundation</p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-black">Core Values</h2>
              <p className="text-black/70 text-sm sm:text-base lg:text-lg mt-3 sm:mt-4 max-w-2xl">
                The principles that guide our journey and every engagement we deliver.
              </p>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {values.map((v, i) => (
              <AnimateIn key={v.title} animation="scale-in" delay={80 + i * 60}>
                <div className="card p-4 sm:p-6 lg:p-8 h-full hover:shadow-lg border-t-4 group transition-all duration-300" style={{ borderTopColor: 'var(--brand)' }}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-display font-bold text-lg sm:text-xl">{i + 1}</span>
                  </div>
                  <h3 className="font-display font-bold text-[var(--brand)] text-base sm:text-lg mb-2 sm:mb-3 group-hover:text-[var(--accent)] transition-colors duration-300">{v.title}</h3>
                  <p className="text-black/80 text-xs sm:text-sm leading-relaxed">{v.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
