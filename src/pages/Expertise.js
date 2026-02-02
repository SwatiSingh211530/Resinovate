import AnimateIn from '../components/AnimateIn';

const industries = [
  {
    title: 'Automobiles',
    desc: 'SAP and IT solutions for OEMs, suppliers, and aftermarket – from production to supply chain and dealer management.',
  },
  {
    title: 'Manufacturing',
    desc: 'ERP, MES integration, and process optimization for discrete and process manufacturing.',
  },
  {
    title: 'Software',
    desc: 'IT and SAP support for software companies – internal systems, integrations, and scalable operations.',
  },
  {
    title: 'Media',
    desc: 'Content, rights, and business operations – SAP and custom solutions for media and entertainment.',
  },
  {
    title: 'Tax & Revenue Management',
    desc: 'Solutions and integrations for tax compliance, revenue management, and financial reporting.',
  },
];

export default function Expertise() {
  return (
    <>
      <section className="bg-gradient-to-br from-[var(--brand)] to-slate-800 text-white py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Expertise & Industries</h1>
            <p className="text-white/90 text-sm sm:text-base lg:text-lg max-w-2xl">
              Depth of experience across sectors – from automobiles to tax and revenue management.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-[var(--accent)]/5 to-[var(--brand)]/5 relative overflow-hidden">
        <div className="hidden sm:block absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[var(--accent)]/15 rounded-full blur-3xl -mr-32 sm:-mr-48 -mt-32 sm:-mt-48" />
        <div className="hidden sm:block absolute bottom-0 left-0 w-56 sm:w-80 h-56 sm:h-80 bg-[var(--brand)]/10 rounded-full blur-3xl -ml-28 sm:-ml-40 -mb-28 sm:-mb-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateIn animation="fade-in-up">
            <p className="text-black text-sm sm:text-base lg:text-lg max-w-2xl mb-8 sm:mb-12">
              We bring industry context and best practices to every engagement, so solutions fit your business from day one.
            </p>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {industries.map((i, idx) => (
              <AnimateIn key={i.title} animation="scale-in" delay={80 + idx * 70}>
                <div className="card p-4 sm:p-6 lg:p-8 h-full transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] sm:hover:scale-[1.05] group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] text-white flex items-center justify-center font-display font-bold text-base sm:text-lg mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110 sm:group-hover:scale-125 group-hover:rotate-6">
                    {i.title[0]}
                  </div>
                  <h2 className="font-display font-semibold text-[var(--brand)] text-lg sm:text-xl mb-2 sm:mb-3 group-hover:text-[var(--accent)] transition-colors duration-300">{i.title}</h2>
                  <p className="text-black text-xs sm:text-sm opacity-90">{i.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
