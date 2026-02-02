import { useState } from 'react';
import AnimateIn from '../components/AnimateIn';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    
    // Construct mailto link
    const mailtoLink = `mailto:contact@resinovate.com?subject=${encodeURIComponent(form.subject || 'Contact Request')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`)}`;
    
    // Open mailto link
    window.location.href = mailtoLink;
    
    // Show success message
    setStatus({ type: 'success', message: 'Thank you! Your default email client is opening. Please send the email to reach us.' });
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    setLoading(false);
  };

  return (
    <>
      <section className="bg-gradient-to-br from-[var(--brand)] to-slate-800 text-white py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-in-up">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-white">
            Get in touch – we’d love to hear from you and discuss how we can help.
          </p>
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <AnimateIn animation="fade-in-up">
              <h2 className="section-heading mb-6">Send a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-black mb-1">Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand)] focus:border-[var(--brand)]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-black mb-1">Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand)] focus:border-[var(--brand)]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-black mb-1">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand)] focus:border-[var(--brand)]"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-black mb-1">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand)] focus:border-[var(--brand)]"
                    placeholder="Brief subject"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-black mb-1">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--brand)] focus:border-[var(--brand)]"
                    placeholder="Your message"
                  />
                </div>
                {status && (
                  <p className={`text-sm ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                    {status.message}
                  </p>
                )}
                <button type="submit" disabled={loading} className="btn-primary disabled:opacity-70 transition-transform hover:scale-105">
                  {loading ? 'Sending…' : 'Send message'}
                </button>
              </form>
            </AnimateIn>

            <AnimateIn animation="slide-in-right" delay={100}>
              <div className="relative group rounded-2xl overflow-hidden shadow-lg mb-4 sm:mb-6 h-40 sm:h-48">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80"
                  alt="Office – SAP Consulting"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h2 className="section-heading mb-4 sm:mb-6">Contact Info</h2>
              <div className="space-y-4 sm:space-y-6 text-black">
                <div className="card p-4 sm:p-6 border-l-4" style={{ borderLeftColor: 'var(--brand)' }}>
                  <p className="text-xs sm:text-sm font-medium text-[var(--brand)] uppercase tracking-wider mb-1 sm:mb-2">Email</p>
                  <a href="mailto:consult@example.com" className="text-base sm:text-lg font-semibold text-black hover:text-[var(--brand)] transition-colors duration-300 break-all">consult@example.com</a>
                </div>
                <div className="card p-4 sm:p-6 border-l-4" style={{ borderLeftColor: 'var(--accent)' }}>
                  <p className="text-xs sm:text-sm font-medium text-[var(--accent)] uppercase tracking-wider mb-1 sm:mb-2">Phone</p>
                  <a href="tel:+919920040356" className="text-base sm:text-lg font-semibold text-black hover:text-[var(--accent)] transition-colors duration-300">+91 99200 40356</a>
                </div>
                <div className="card p-4 sm:p-6 border-l-4 border-l-indigo-500">
                  <p className="text-xs sm:text-sm font-medium text-indigo-600 uppercase tracking-wider mb-1 sm:mb-2">Office Location</p>
                  <p className="text-black text-sm sm:text-base">Address – Google Map link to be added later.</p>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
