import { Award, Users, Clock, ChefHat } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const stats = [
  { icon: ChefHat, value: '3', label: 'Master Chefs' },
  { icon: Users, value: '500+', label: 'Happy Guests / Day' },
  { icon: Award, value: '15+', label: 'Culinary Awards' },
  { icon: Clock, value: '12', label: 'Years of Excellence' },
];

export default function About() {
  const leftRef = useScrollAnimation();
  const rightRef = useScrollAnimation();

  return (
    <section id="about" className="py-20 px-4 md:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Images */}
        <div ref={leftRef} className="animate-on-scroll relative">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80"
              alt="Restaurant interior"
              className="w-full h-96 md:h-[480px] object-cover rounded-3xl shadow-2xl"
              loading="lazy"
            />
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-amber-500 rounded-2xl p-5 shadow-xl">
              <p className="text-white text-3xl font-bold font-display">12</p>
              <p className="text-amber-100 text-sm">Years of</p>
              <p className="text-white text-sm font-semibold">Excellence</p>
            </div>
            {/* Secondary image */}
            <div className="absolute -top-6 -left-6 w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=300&q=80"
                alt="Chef cooking"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Text */}
        <div ref={rightRef} className="animate-on-scroll">
          <p className="text-amber-500 font-medium uppercase tracking-widest text-sm mb-3">Our Story</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 mb-6 leading-tight">
            A Passion for Flavour,<br />
            <em className="text-amber-500 not-italic">A Pursuit of Perfection</em>
          </h2>
          <p className="text-stone-500 leading-relaxed mb-5">
            Founded in 2012 by Executive Chef Émile Laurent, Saveur was born from a simple belief: that truly exceptional food can transform an evening into a memory. We source ingredients from artisan producers, cultivate relationships with local farmers, and let the seasons guide our menu.
          </p>
          <p className="text-stone-500 leading-relaxed mb-8">
            Our team of three master chefs brings expertise spanning Paris, Tokyo, and New York to every plate. From our signature Wagyu Tenderloin to our house-made pastas, each dish reflects our unwavering commitment to quality.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center p-4 bg-amber-50 rounded-2xl">
                <Icon size={22} className="text-amber-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-stone-800 font-display">{value}</p>
                <p className="text-xs text-stone-500 leading-tight mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
