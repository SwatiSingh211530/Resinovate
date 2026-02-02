import { Link } from 'react-router-dom';
import AnimateIn from '../components/AnimateIn';

const services = [
  {
    title: 'Customized Reports',
    desc: 'Custom reports, dashboards, and analytics tailored to your KPIs and business needs.',
    benefit: 'Better decisions with the right data at the right time.',
  },
  {
    title: 'RICEFW Development',
    desc: 'Reports, Interfaces, Conversions, Enhancements, Forms, and Workflows development to extend and align ERP systems with your processes.',
    benefit: 'Faster go-lives and a solution that fits your unique needs.',
  },
  {
    title: 'Technical Upgrades',
    desc: 'End-to-end technical upgrades, planning, testing, and cutover support to keep platforms supported and secure.',
    benefit: 'Adopt new features, reduce technical debt, and improve platform stability.',
  },
  {
    title: 'System Integration',
    desc: 'Integration with third-party systems, cloud platforms, and legacy applications via APIs and middleware.',
    benefit: 'Unified data and processes across your landscape and reduced manual handoffs.',
  },
  {
    title: 'AMS (Application Management Services)',
    desc: 'Ongoing support, enhancements, and continuous improvement of your applications and landscapes.',
    benefit: 'Stable operations, predictable costs, and room to focus on strategic initiatives.',
  },
  {
    title: 'Software Testing',
    desc: 'Functional, integration, and regression testing – manual and automated – to ensure quality across releases.',
    benefit: 'Higher quality releases, fewer production issues, and confidence in change.',
  },
  {
    title: 'SAP HCM & Payroll (India) Implementation',
    desc: 'Human Capital Management and India payroll implementation, localisation, and compliance support.',
    benefit: 'Compliant payroll, streamlined HR processes, and better workforce insights.',
  },
  {
    title: 'Training & Enablement',
    desc: 'Role-based and technical training for end users, key users, and IT teams to accelerate adoption.',
    benefit: 'Higher adoption, fewer support tickets, and empowered teams.',
  },
];

export default function Services() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-[var(--brand)] to-slate-800 text-white py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand)]/95 to-slate-800/80" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Services</h1>
            <p className="text-gray-200 text-sm sm:text-base lg:text-lg max-w-2xl">
              Resinovate IT Services & Consulting — tailored IT, SAP & ERP solutions delivered with resilience and innovation.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <p className="text-black text-sm sm:text-base lg:text-lg max-w-2xl mb-8 sm:mb-12">
              Each service is designed to deliver clear business value – from faster implementations to stable operations and better insights.
            </p>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {services.map((s, i) => (
              <AnimateIn key={s.title} animation="slide-in-right" delay={60 + (i % 2) * 80}>
                <div className="card p-4 sm:p-6 lg:p-8 hover:border-gray-200 transition-all duration-300 h-full">
                  <h2 className="font-display font-semibold text-[var(--brand)] text-lg sm:text-xl mb-2 sm:mb-4">{s.title}</h2>
                  <p className="text-black text-sm sm:text-base mb-3 sm:mb-4 opacity-90">{s.desc}</p>
                  <div className="pt-3 sm:pt-4 border-t border-gray-100">
                    <p className="text-xs sm:text-sm font-medium text-gray-700">Business benefit</p>
                    <p className="text-black text-xs sm:text-sm mt-1 opacity-90">{s.benefit}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Service Portfolio / Use Cases */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white to-slate-50 relative overflow-hidden">
        <div className="hidden sm:block absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-[var(--accent)]/10 rounded-full blur-3xl -mb-32 sm:-mb-48 -ml-32 sm:-ml-48" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateIn animation="fade-in-up">
            <p className="text-[var(--brand)] font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">Our Expertise</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-3 sm:mb-4">Service Highlights</h2>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-2xl mb-8 sm:mb-12">Real-world applications of our services across industries</p>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                title: 'Manufacturing Transformation',
                services: ['ERP Implementation', 'Custom Development', 'Integration'],
                result: 'Reduced operational costs by 35%'
              },
              {
                title: 'Digital Supply Chain',
                services: ['System Integration', 'AMS', 'Custom Reports'],
                result: 'Improved visibility across 15+ warehouses'
              },
              {
                title: 'Enterprise HCM Solution',
                services: ['HCM & Payroll Implementation', 'Training & Enablement', 'AMS'],
                result: 'Streamlined payroll for 2000+ employees'
              },
              {
                title: 'Cloud-First Migration',
                services: ['Technical Upgrades', 'System Integration', 'Testing'],
                result: 'Zero downtime migration completed'
              },
            ].map((useCase, i) => (
              <AnimateIn key={useCase.title} animation="scale-in" delay={80 + (i % 2) * 80}>
                <div className="card p-4 sm:p-6 lg:p-8 h-full group hover:shadow-2xl transition-all duration-300 border-l-4 border-l-[var(--accent)]">
                  <h3 className="font-display font-semibold text-[var(--brand)] text-lg sm:text-xl mb-3 sm:mb-4 group-hover:text-[var(--accent)] transition-colors duration-300">
                    {useCase.title}
                  </h3>
                  <div className="mb-4 sm:mb-6">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 sm:mb-3">Services Used</p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {useCase.services.map((svc) => (
                        <span key={svc} className="px-2 sm:px-3 py-0.5 sm:py-1 bg-[var(--brand)]/10 text-[var(--brand)] text-[10px] sm:text-xs font-semibold rounded-full">
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 sm:pt-4 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 sm:mb-2">Key Result</p>
                    <p className="text-black font-semibold text-base sm:text-lg">{useCase.result}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[var(--brand)] to-slate-800 text-white relative overflow-hidden">
        <div className="hidden sm:block absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white/5 rounded-full blur-3xl -mr-32 sm:-mr-48 -mt-32 sm:-mt-48" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimateIn animation="fade-in-up">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Need a Custom Solution?</h2>
            <p className="text-gray-200 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
              Let's discuss your specific requirements and design the perfect solution for your business.
            </p>
            <Link to="/contact" className="inline-flex items-center justify-center px-5 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-lg font-semibold text-[var(--brand)] bg-white hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 uppercase tracking-wide text-sm sm:text-base touch-target">
              Get In Touch
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
