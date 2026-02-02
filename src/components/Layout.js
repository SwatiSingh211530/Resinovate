import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/services', label: 'Our Expertise' },
  { path: '/expertise', label: 'Industries' },
  { path: '/leadership', label: 'Leadership' },
  { path: '/why-choose-us', label: 'Why Choose Us' },
  { path: '/contact', label: 'Contact Us' },
];

const footerServices = [
  'SAP RICEFW Development',
  'SAP Technical Upgrades',
  'System Integration',
  'AMS Services',
  'SAP HCM & Payroll (IN)',
  'Software Testing',
  'SAP Trainings',
  'Customized Reports',
];

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu when route changes
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 overflow-x-hidden">
      {/* Background decorations - hidden on mobile for performance */}
      <div aria-hidden className="hidden sm:block fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute left-[-12%] top-[-12%] w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 opacity-30 sm:opacity-40 filter blur-3xl animate-blob" />
        <div className="absolute right-[-12%] bottom-[-12%] w-[350px] sm:w-[560px] h-[350px] sm:h-[560px] rounded-full bg-gradient-to-br from-pink-400 to-red-500 opacity-20 sm:opacity-30 filter blur-3xl animate-blob-2" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200 safe-top">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-[72px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0" onClick={closeMenu}>
              <span className="font-display font-bold text-xl sm:text-2xl" style={{ color: 'var(--brand)' }}>Resinovate</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`font-medium text-xs xl:text-sm uppercase tracking-wide transition-colors whitespace-nowrap ${
                    location.pathname === path ? 'text-black' : 'text-gray-700 hover:text-black'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link to="/contact" className="inline-flex items-center px-4 xl:px-5 py-2 xl:py-2.5 rounded-lg font-semibold text-white bg-black hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg text-sm">
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden p-2 -mr-2 rounded-lg text-black hover:bg-gray-100 touch-target flex items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {menuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-200 max-h-[calc(100vh-4rem)] overflow-y-auto">
              <div className="flex flex-col gap-1">
                {navLinks.map(({ path, label }) => (
                  <Link
                    key={path}
                    to={path}
                    className={`px-4 py-3 rounded-lg font-medium text-base touch-target ${
                      location.pathname === path ? 'bg-gray-100 text-black' : 'text-gray-700 hover:bg-gray-50 active:bg-gray-100'
                    }`}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                ))}
                <Link 
                  to="/contact" 
                  className="btn-primary mx-4 mt-3 text-center touch-target" 
                  onClick={closeMenu}
                >
                  Get Started
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="site-footer safe-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="footer-title text-lg">Resinovate</h3>
              <p className="text-sm text-white/90 leading-relaxed">Resilience with Innovation. IT Software Development & SAP Consulting.</p>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <a href="mailto:consult@example.com" className="footer-link">consult@example.com</a>
                <span className="hidden sm:inline text-white/50">•</span>
                <a href="tel:+919920040356" className="footer-link">+91 99200 40356</a>
              </div>
            </div>
            
            {/* Company Links */}
            <div>
              <h4 className="footer-title">Company</h4>
              <ul className="space-y-2">
                <li><Link to="/about" className="footer-link touch-target inline-block py-1">Mission & Vision</Link></li>
                <li><Link to="/about" className="footer-link touch-target inline-block py-1">Our Story</Link></li>
                <li><Link to="/leadership" className="footer-link touch-target inline-block py-1">Our Journey</Link></li>
                <li><Link to="/contact" className="footer-link touch-target inline-block py-1">Contact Us</Link></li>
              </ul>
            </div>
            
            {/* Solutions */}
            <div>
              <h4 className="footer-title">Solutions</h4>
              <ul className="space-y-2">
                {footerServices.slice(0, 6).map((s) => (
                  <li key={s}>
                    <Link to="/services" className="footer-link touch-target inline-block py-1 text-sm">{s}</Link>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Contact Info */}
            <div>
              <h4 className="footer-title">Contact & Location</h4>
              <div className="space-y-2 text-sm text-white/90">
                <p>Email: <a href="mailto:consult@example.com" className="footer-link">consult@example.com</a></p>
                <p>Phone: <a href="tel:+919920040356" className="footer-link">+91 99200 40356</a></p>
                <p className="mt-3">Address: • Registered office</p>
              </div>
            </div>
          </div>
          
          {/* Footer Bottom */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-white/20 text-center sm:text-left text-sm text-white/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>© {new Date().getFullYear()} Resinovate. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <a href="https://api.whatsapp.com/send/?phone=+919920040356" className="footer-link touch-target inline-flex items-center py-1">WhatsApp</a>
              <span className="footer-link">Designed by Resinovate</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
