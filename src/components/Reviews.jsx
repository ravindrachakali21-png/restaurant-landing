import { Star, Quote } from 'lucide-react';
import { reviews } from '../data/data';
import { useScrollAnimation, useScrollAnimationMultiple } from '../hooks/useScrollAnimation';

function StarRow({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={14} fill={i <= rating ? '#f59e0b' : 'none'} className={i <= rating ? 'text-amber-500' : 'text-stone-300'} />
      ))}
    </div>
  );
}

export default function Reviews() {
  const headingRef = useScrollAnimation();
  const gridRef = useScrollAnimationMultiple();

  return (
    <section id="reviews" className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="animate-on-scroll text-center mb-12">
          <p className="text-amber-500 font-medium uppercase tracking-widest text-sm mb-2">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 mb-4">
            What Our Guests Say
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="#f59e0b" className="text-amber-500" />)}
            </div>
            <span className="text-stone-700 font-semibold text-lg">4.9</span>
            <span className="text-stone-400 text-sm">based on 2,400+ reviews</span>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map(review => (
            <div
              key={review.id}
              className="animate-on-scroll bg-stone-50 rounded-2xl p-7 hover:shadow-lg transition-all duration-300 relative group"
            >
              <Quote size={32} className="absolute top-5 right-6 text-amber-200 group-hover:text-amber-300 transition-colors" />
              
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-amber-200"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold text-stone-800">{review.name}</p>
                  <p className="text-stone-400 text-xs">{review.location}</p>
                  <div className="mt-1">
                    <StarRow rating={review.rating} />
                  </div>
                </div>
                <span className="ml-auto text-xs text-stone-400 shrink-0">{review.date}</span>
              </div>

              <p className="text-stone-600 leading-relaxed text-sm italic">"{review.text}"</p>
            </div>
          ))}
        </div>

        {/* Review badges */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {['TripAdvisor Excellence', 'Michelin Guide', 'Zagat Rated', 'Forbes Travel'].map(badge => (
            <div key={badge} className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-5 py-2.5 rounded-full">
              <Award size={14} className="text-amber-500" />
              <span className="text-sm font-medium text-stone-700">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Award({ size, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  );
}
