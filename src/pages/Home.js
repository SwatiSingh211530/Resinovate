import { Link } from 'react-router-dom';
import AnimateIn from '../components/AnimateIn';
import HeroCarousel from '../components/HeroCarousel';

const differentiators = [
  { icon: '1', title: 'Entire Range of IT & ERP Services', desc: 'From implementation to assessment, AMS to upgrades or new enhancements.' },
  { icon: '2', title: 'Highly Experienced Leadership', desc: 'Senior management with 16+ & 24+ years of delivery and hands-on experience.' },
  { icon: '3', title: 'Industry Specific Solutions', desc: 'Expertise across Automobiles, Manufacturing, Software, Media, Tax & Revenue Management.' },
  { icon: '4', title: 'Flexible Delivery Model', desc: 'Project delivery through onsite, offsite or hybrid model as per client requirements.' },
  { icon: '5', title: 'Dedicated Project Management', desc: 'PMP-led delivery and SAP Solution Manager for governance and quality.' },
  { icon: '6', title: 'Focus on People, Process & Technology', desc: 'We improve project delivery with a focus on people, process and technology.' },
  { icon: '7', title: 'Proven Customer Base', desc: 'Worked with Siemens, SAP Labs, Bosch, HCL and more.' },
  { icon: '8', title: 'Cost Effective Solutions', desc: 'We deliver cost-effective, quality-driven solutions to our customers.' },
];

const sapSolutions = [
  { title: 'RICEFW Development', desc: 'Reports, Interfaces, Conversions, Enhancements, Forms & Workflows development to extend and align ERP systems with your business.', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&q=80' },
  { title: 'Technical Upgrades', desc: 'End-to-end technical upgrades and Unicode conversions with planning, testing and cutover support.', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80' },
  { title: 'System Integration', desc: 'Integration with third-party systems, cloud platforms and legacy applications.', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80' },
  { title: 'AMS (Application Management Services)', desc: 'Ongoing support, enhancements and continuous improvement for your applications and landscapes.', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80' },
  { title: 'HCM & Payroll (India)', desc: 'Human Capital Management and India payroll implementation, localisation, and compliance support.', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80' },
  { title: 'Software Testing', desc: 'Functional, integration and regression testing to ensure quality across releases.', img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=80' },
];

const innovations = [
  { title: 'Training & Enablement', desc: 'Role-based and technical training for end users, key users and IT teams.' },
  { title: 'Customized Reports', desc: 'Custom reports, dashboards and analytics tailored to your KPIs.' },
  { title: 'E-Invoice / GST Connector', desc: 'Stay compliant with E-Invoice and GST integrations where applicable.' },
  { title: 'Master Data Management', desc: 'Streamline and optimize your data with accuracy and consistency across systems.' },
];

const stats = [
  { value: '105+', label: 'Total Projects' },
  { value: '33+', label: 'Clientele Served' },
  { value: '16+', label: 'Years Experience' },
  { value: '24+', label: 'Years Leadership' },
];

const clientLogos = ['Siemens', 'SAP Labs', 'Bosch', 'HCL', 'Tech Park'];

export default function Home() {
  return (
    <>
      <HeroCarousel />

      {/* Stats strip */}
      <section className="py-8 sm:py-10 lg:py-12 bg-[var(--brand)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {stats.map((s, i) => (
              <AnimateIn key={s.label} animation="fade-in-up" delay={i * 80}>
                <div className="text-center py-2 sm:py-0">
                  <p className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl mb-0.5 sm:mb-1">{s.value}</p>
                  <p className="text-gray-200 text-xs sm:text-sm font-medium uppercase tracking-wider">{s.label}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome / About section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <AnimateIn animation="fade-in-up">
              <p className="text-gray-600 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">About Us</p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4 sm:mb-6 leading-tight">Welcome To Resinovate IT Services & Consulting</h2>
              <p className="text-black text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                Resinovate IT Services & Consulting Pvt. Ltd. is an IT software development and consulting company delivering innovative SAP and ERP solutions to small and mid-sized businesses. We focus on efficient, scalable, high-quality solutions that drive operational excellence and sustainable growth.
              </p>
              <Link to="/about" className="btn-primary">
                Learn More
              </Link>
            </AnimateIn>
            <AnimateIn animation="slide-in-right" delay={100}>
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/images/AdobeStock_147062140.jpeg"
                  alt="Team collaboration at Resinovate"
                  className="w-full h-56 sm:h-64 lg:h-72 xl:h-80 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900/80 to-transparent p-4 sm:p-6">
                  <h3 className="font-display font-semibold text-white text-lg sm:text-xl">Our USP</h3>
                  <p className="text-gray-200 text-xs sm:text-sm mt-1">16+ & 24+ years experience · Global delivery · Quality-driven</p>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <p className="text-gray-600 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">Our USP</p>
            <h2 className="section-heading mb-8 sm:mb-12 text-black">Key Differentiators</h2>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {differentiators.map((d, i) => (
              <AnimateIn key={d.title} animation="scale-in" delay={60 + i * 50}>
                <div className="card p-4 sm:p-6 h-full hover:border-gray-200 transition-all duration-300">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[var(--brand)] text-white flex items-center justify-center font-display font-bold text-base sm:text-lg mb-3 sm:mb-4">
                    {d.icon}
                  </div>
                  <h3 className="font-display font-semibold text-[var(--brand)] text-base sm:text-lg mb-2">{d.title}</h3>
                  <p className="text-black text-xs sm:text-sm opacity-90">{d.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Our Valued Clients */}
      <section className="py-10 sm:py-12 lg:py-14 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <h2 className="section-heading text-center mb-6 sm:mb-10 text-black">Our Valued Clients</h2>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 lg:gap-8 xl:gap-12">
              {clientLogos.map((name, i) => (
                <div
                  key={name}
                  className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg bg-gray-100 border border-gray-200 font-display font-semibold text-black text-sm sm:text-base lg:text-lg hover:bg-gray-50 hover:border-gray-300 transition-colors"
                >
                  {name}
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* SAP Solutions */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <p className="text-gray-600 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">Solutions</p>
            <h2 className="section-heading mb-8 sm:mb-12 text-black">Our Services</h2>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {sapSolutions.map((s, i) => (
              <AnimateIn key={s.title} animation="fade-in-up" delay={80 + (i % 3) * 60}>
                <div className="card overflow-hidden h-full hover:border-gray-200 transition-all duration-300 group">
                  <div className="h-36 sm:h-40 lg:h-44 overflow-hidden relative">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                  <div className="p-4 sm:p-6 lg:p-8">
                    <h3 className="font-display font-semibold text-[var(--brand)] text-lg sm:text-xl mb-2">{s.title}</h3>
                    <p className="text-black text-xs sm:text-sm opacity-90 mb-3 sm:mb-4">{s.desc}</p>
                    <Link to="/services" className="inline-block btn-outline text-sm">
                      Read More →
                    </Link>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
          <AnimateIn animation="fade-in-up" className="mt-8 sm:mt-10 text-center">
            <Link to="/services" className="btn-primary">View All Services</Link>
          </AnimateIn>
        </div>
      </section>

      {/* Portfolio Gallery Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 sm:w-72 h-48 sm:h-72 bg-[var(--accent)]/10 rounded-full blur-3xl -mr-24 sm:-mr-36 -mt-24 sm:-mt-36" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateIn animation="fade-in-up">
            <p className="text-[var(--brand)] font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">Success Stories</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-3 sm:mb-4">Recent Projects</h2>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-2xl mb-8 sm:mb-12">Showcase of our latest implementations and transformations</p>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { title: 'ERP System Implementation', category: 'Implementation', color: 'from-blue-500 to-cyan-500' },
              { title: 'Technical Upgrade & Migration', category: 'Upgrade', color: 'from-purple-500 to-pink-500' },
              { title: 'Custom Development Suite', category: 'Development', color: 'from-emerald-500 to-teal-500' },
              { title: 'Cloud Integration Project', category: 'Integration', color: 'from-orange-500 to-red-500' },
              { title: 'HCM Payroll Solution', category: 'HCM', color: 'from-indigo-500 to-blue-500' },
              { title: 'Business Intelligence Setup', category: 'Analytics', color: 'from-rose-500 to-pink-500' },
            ].map((project, i) => (
              <AnimateIn key={project.title} animation="scale-in" delay={50 + i * 60}>
                <div className="group relative overflow-hidden rounded-lg cursor-pointer h-48 sm:h-56 lg:h-64">
                  <div className={`w-full h-full bg-gradient-to-br ${project.color} flex items-center justify-center relative`}>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40" />
                    <div className="relative z-10 text-center text-white transform group-hover:scale-110 transition-transform duration-300 px-4">
                      <div className="text-xs sm:text-sm font-semibold text-white/80 uppercase tracking-wider mb-1 sm:mb-2">{project.category}</div>
                      <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold">{project.title}</h3>
                    </div>
                  </div>
                  <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 transition-colors duration-300 rounded-lg" />
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[var(--brand)]/5 to-[var(--accent)]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <p className="text-[var(--brand)] font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">Client Feedback</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-3 sm:mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-2xl mb-8 sm:mb-12">Trusted by industry leaders for our expertise and commitment</p>
          </AnimateIn>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { name: 'Siemens', role: 'Enterprise Client', quote: 'Resinovate delivered excellence in our SAP implementation with minimal disruption to operations.' },
              { name: 'Bosch', role: 'Technical Partner', quote: 'Their technical expertise and 24+ years of leadership made the upgrade seamless and efficient.' },
              { name: 'HCL', role: 'Strategic Partner', quote: 'The team\'s dedication to understanding our needs and delivering quality solutions is unmatched.' },
            ].map((testimonial, i) => (
              <AnimateIn key={testimonial.name} animation="slide-in-up" delay={80 + i * 80}>
                <div className="card p-4 sm:p-6 lg:p-8 h-full hover:shadow-2xl transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[var(--accent)] transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] flex items-center justify-center text-white font-display font-bold text-sm sm:text-base">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-black text-sm sm:text-base">{testimonial.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-black opacity-90 italic text-sm sm:text-base">"{testimonial.quote}"</p>
                  <div className="flex gap-0.5 sm:gap-1 mt-3 sm:mt-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-[var(--accent)] text-sm sm:text-base">★</span>
                    ))}
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Our Innovations / Products */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <p className="text-gray-600 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2">Our Products</p>
            <h2 className="section-heading mb-8 sm:mb-12 text-black">Our Innovations</h2>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {innovations.map((item, i) => (
              <AnimateIn key={item.title} animation="scale-in" delay={80 + i * 70}>
                <div className="card p-4 sm:p-6 h-full hover:border-gray-200 transition-all duration-300">
                  <h3 className="font-display font-semibold text-[var(--brand)] text-base sm:text-lg mb-2 sm:mb-3">{item.title}</h3>
                  <p className="text-black text-xs sm:text-sm opacity-90">{item.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[var(--brand)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateIn animation="fade-in-up">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Ready to Get Started?</h2>
            <p className="text-gray-100 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve resilience with innovation.
            </p>
            <Link to="/contact" className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold text-[var(--brand)] bg-white hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-sm sm:text-base">
              Get in Touch
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
