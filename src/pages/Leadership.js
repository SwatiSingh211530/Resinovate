import AnimateIn from '../components/AnimateIn';
import AvatarInitials from '../components/AvatarInitials';

const leaders = [
  {
    name: 'Rozi Singh',
    role: 'Senior SAP Consultant',
    experience: '16+ years',
    bio: '16+ years of experience in SAP design, development, testing, and post go-live support. Onsite–offshore delivery experience (India, North America, Germany, UK, USA, UAE). Industry exposure: Automobile, Manufacturing, Software, Media, Tax & Revenue. Worked with Siemens, Robert Bosch, SAP Labs, NTT Data, Invenio, LSI.',
  },
  {
    name: 'Davesh Singh',
    role: 'Engineering & Delivery Leader',
    experience: '24+ years',
    bio: '24+ years of experience in SAP delivery and solution management. PMP Certified | SAP Certified Solution Manager. Onsite–offshore experience (US, UK, Germany, Australia, India). Worked with Siemens, SAP Labs, HCL Technologies.',
  },
];

const advisors = [
  { name: 'Alok Shankar', role: 'Co-Founder, Nudgespot | VP of Product, Zeta Global' },
  { name: 'Pawan Kumar', role: 'Insurance Leader | AWS & Azure Expert | Guidewire PO at QBE North America' },
];

export default function Leadership() {
  return (
    <>
      <section className="bg-gradient-to-br from-[var(--brand)] to-slate-800 text-white py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Leadership & Team</h1>
            <p className="text-gray-200 text-sm sm:text-base lg:text-lg max-w-2xl">
              The people behind our delivery – experience, accountability, and client focus.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-[var(--brand)]/5 to-[var(--accent)]/5 relative overflow-hidden">
        <div className="hidden sm:block absolute top-0 left-0 w-48 sm:w-72 h-48 sm:h-72 bg-[var(--brand)]/10 rounded-full blur-3xl -ml-24 sm:-ml-36 -mt-24 sm:-mt-36" />
        <div className="hidden sm:block absolute bottom-0 right-0 w-56 sm:w-80 h-56 sm:h-80 bg-[var(--accent)]/10 rounded-full blur-3xl -mr-28 sm:-mr-40 -mb-28 sm:-mb-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateIn animation="fade-in-up">
            <h2 className="section-heading mb-8 sm:mb-12">Leadership Team</h2>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16">
            {leaders.map((person, i) => (
              <AnimateIn key={person.name} animation="fade-in-up" delay={i * 100}>
                <div className="card p-4 sm:p-6 lg:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6 h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group">
                  <div className="flex-shrink-0 flex justify-center sm:justify-start">
                    <AvatarInitials name={person.name} className="w-20 h-20 sm:w-24 sm:h-24 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="font-display font-semibold text-[var(--brand)] text-lg sm:text-xl group-hover:text-[var(--accent)] transition-colors duration-300">{person.name}</h3>
                    <p className="text-[var(--brand)] font-semibold mt-1 text-sm sm:text-base">{person.role}</p>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1 font-medium">{person.experience}</p>
                    <p className="text-black mt-3 sm:mt-4 opacity-90 leading-relaxed text-sm sm:text-base">{person.bio}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn animation="fade-in-up">
            <h2 className="section-heading mb-6 sm:mb-8">Advisory Board</h2>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {advisors.map((a, i) => (
              <AnimateIn key={a.name} animation="scale-in" delay={80 + i * 60}>
                <div className="card p-4 sm:p-6 flex items-center gap-3 sm:gap-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group border-l-4 border-l-[var(--accent)]">
                  <div className="flex-shrink-0">
                    <AvatarInitials name={a.name} className="w-12 h-12 sm:w-16 sm:h-16 group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h3 className="font-display font-semibold text-[var(--brand)] text-sm sm:text-base group-hover:text-[var(--accent)] transition-colors duration-300">{a.name}</h3>
                    <p className="text-black text-xs sm:text-sm opacity-90 leading-snug">{a.role}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
