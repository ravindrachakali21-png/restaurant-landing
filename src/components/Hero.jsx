import { ChevronDown, Star, Clock, Award } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
          alt="Restaurant interior"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-32 right-12 w-24 h-24 border border-amber-400/30 rounded-full animate-pulse hidden lg:block" />
      <div className="absolute bottom-40 left-12 w-16 h-16 border border-amber-400/20 rounded-full animate-pulse hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center text-white">
        <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-up">
          <Star size={14} fill="currentColor" className="text-amber-400" />
          <span className="text-amber-300 text-sm font-medium">Award-Winning Fine Dining</span>
          <Star size={14} fill="currentColor" className="text-amber-400" />
        </div>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-fade-up" style={{ animationDelay: '0.1s', animationFillMode: 'both', opacity: 0 }}>
          Where Every Meal<br />
          <em className="text-amber-400 not-italic">Tells a Story</em>
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s', animationFillMode: 'both', opacity: 0 }}>
          Exquisite French-Mediterranean cuisine crafted with passion, served in an atmosphere of timeless elegance. Come experience the extraordinary.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.3s', animationFillMode: 'both', opacity: 0 }}>
          <button
            onClick={() => scrollTo('menu')}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/30"
          >
            Explore Our Menu
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="border border-white/40 hover:border-white text-white font-semibold px-8 py-4 rounded-full backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
          >
            Reserve a Table
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-16 animate-fade-up" style={{ animationDelay: '0.4s', animationFillMode: 'both', opacity: 0 }}>
          {[
            { icon: Star, value: '4.9', label: 'Rating' },
            { icon: Award, value: '15+', label: 'Awards' },
            { icon: Clock, value: '12 Yrs', label: 'Experience' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 mb-1">
                <Icon size={16} className="text-amber-400" />
                <span className="text-2xl font-bold text-white">{value}</span>
              </div>
              <span className="text-white/60 text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Down */}
      <button
        onClick={() => scrollTo('menu')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
