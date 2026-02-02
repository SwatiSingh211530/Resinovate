import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    
    title: 'Rise with SAP Services',
    lines: ['Implementation, Conversion,', 'Migration, Integration,', 'Advisory/Audit, Licensing', '& Application Maintenance', 'Services'],
    cta: 'Get Started',
    ctaLink: '/contact',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=80',
  },
  {
    
    title: 'Grow with SAP & BTP Services',
    lines: ['Implementation, Integration,', 'Licensing & Application', 'Maintenance Services'],
    cta: 'Get Started',
    ctaLink: '/contact',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80',
  },
  {
    
    title: 'SAP Authorized Partner',
    subtitle: 'SAP Services and Business Solutions',
    lines: ['SAP Services'],
    cta: 'Know More',
    ctaLink: '/services',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [isAutoPlay]);

  const go = (i) => {
    setCurrent((i + slides.length) % slides.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 6000);
  };

  return (
    <section className="relative bg-gradient-to-br from-[var(--brand)] to-indigo-900 text-white overflow-hidden min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] flex">
      {/* Simple background - hidden on mobile */}
      <div className="absolute inset-0 z-0 opacity-30 sm:opacity-40 hidden sm:block">
        <div className="absolute top-10 sm:top-20 right-10 sm:right-20 w-48 sm:w-72 h-48 sm:h-72 bg-[var(--accent)]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 sm:bottom-20 left-10 sm:left-20 w-40 sm:w-64 h-40 sm:h-64 bg-indigo-500/20 rounded-full blur-3xl" />
      </div>

      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 flex items-center transition-opacity duration-700 z-10 ${
            i === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50 sm:bg-black/50 z-0" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-16 lg:py-20 relative z-10">
            <div className="max-w-xl lg:max-w-2xl">
              {/* Title */}
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white mb-4 sm:mb-6 text-balance">
                {slide.title}
              </h1>

              {/* Subtitle */}
              {slide.subtitle && (
                <p className="text-white/80 text-base sm:text-lg mb-4 sm:mb-6 font-medium">
                  {slide.subtitle}
                </p>
              )}

              {/* Content */}
              <div className="text-white/90 text-sm sm:text-base lg:text-lg space-y-0.5 sm:space-y-1 mb-6 sm:mb-8 lg:mb-10">
                {slide.lines.map((line, j) => (
                  <p key={j} className="font-medium">{line}</p>
                ))}
              </div>

              {/* CTA Button */}
              <Link
                to={slide.ctaLink}
                className="inline-flex items-center px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-bold bg-white text-[var(--brand)] hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl uppercase text-xs sm:text-sm tracking-wide touch-target"
              >
                {slide.cta}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-4 sm:bottom-8 left-0 right-0 z-20 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            className={`transition-all duration-300 rounded-full touch-target flex items-center justify-center ${
              i === current 
                ? 'bg-white w-3 h-3' 
                : 'bg-white/50 hover:bg-white/70 w-2.5 h-2.5 sm:w-2 sm:h-2'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Previous Button - Hidden on mobile, visible on tablet+ */}
      <button
        type="button"
        onClick={() => go(current - 1)}
        className="hidden sm:flex absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 hover:bg-white/30 items-center justify-center text-white transition-all duration-300 touch-target"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next Button - Hidden on mobile, visible on tablet+ */}
      <button
        type="button"
        onClick={() => go(current + 1)}
        className="hidden sm:flex absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 hover:bg-white/30 items-center justify-center text-white transition-all duration-300 touch-target"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  );
}
