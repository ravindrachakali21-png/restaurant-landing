import { ArrowRight, Tag } from 'lucide-react';
import { offers } from '../data/data';
import { useScrollAnimationMultiple } from '../hooks/useScrollAnimation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Offers() {
  const headingRef = useScrollAnimation();
  const gridRef = useScrollAnimationMultiple();

  return (
    <section id="offers" className="py-20 px-4 md:px-8 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="animate-on-scroll text-center mb-12">
          <p className="text-amber-500 font-medium uppercase tracking-widest text-sm mb-2">Special Offers</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 mb-4">
            Exclusive Experiences
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            Make every occasion unforgettable with our curated dining packages and seasonal promotions.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map(offer => (
            <div key={offer.id} className="animate-on-scroll group relative overflow-hidden rounded-3xl cursor-pointer hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
              {/* Background Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${offer.color} opacity-80`} />
              </div>

              {/* Discount Badge */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1.5 flex items-center gap-1.5">
                <Tag size={13} className="text-white" />
                <span className="text-white text-sm font-bold">{offer.discount}</span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-white/70 text-xs uppercase tracking-wider mb-1">{offer.subtitle}</p>
                <h3 className="font-display text-2xl font-bold mb-2">{offer.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed mb-4 line-clamp-2">{offer.description}</p>
                <button className="flex items-center gap-2 text-white text-sm font-semibold group/btn">
                  <span>Claim Offer</span>
                  <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-10 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.1),transparent)]" />
          <h3 className="font-display text-3xl font-bold mb-3 relative z-10">Join Our Loyalty Program</h3>
          <p className="text-white/80 mb-6 max-w-md mx-auto relative z-10">
            Earn points with every visit, unlock exclusive members-only menus, and enjoy complimentary upgrades.
          </p>
          <button className="bg-white text-amber-600 font-semibold px-8 py-3 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 relative z-10">
            Sign Up Free
          </button>
        </div>
      </div>
    </section>
  );
}
