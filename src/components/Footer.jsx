import { UtensilsCrossed, Heart } from 'lucide-react';

// Simple social SVG icons (lucide-react v0.383 doesn't export social icons)
const SocialIcons = [
  { label: 'Instagram', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> },
  { label: 'Facebook', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
  { label: 'Twitter', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg> },
  { label: 'YouTube', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg> },
];

const links = {
  Explore: ['Our Menu', 'About Us', 'Special Offers', 'Private Dining', 'Gift Cards'],
  Info: ['Reservations', 'Catering', 'Press & Media', 'Careers', 'Contact Us'],
};

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-amber-500 rounded-full flex items-center justify-center">
                <UtensilsCrossed size={18} className="text-white" />
              </div>
              <span className="font-display text-2xl font-bold">
                Sav<span className="text-amber-400">eur</span>
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs mb-6">
              Award-winning French-Mediterranean cuisine in the heart of the city. Every dish tells a story of passion, precision, and seasonal excellence.
            </p>
            <div className="flex gap-3">
              {SocialIcons.map(({ label, svg }) => (
                <a key={label} href="#" aria-label={label} className="w-9 h-9 bg-stone-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors duration-300 text-white">
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <p className="font-semibold text-white mb-4 uppercase tracking-wider text-xs">{heading}</p>
              <ul className="flex flex-col gap-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-stone-400 text-sm hover:text-amber-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="bg-stone-800 rounded-2xl p-6 md:p-8 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div>
              <h3 className="font-display text-xl font-bold mb-1">Stay in the Loop</h3>
              <p className="text-stone-400 text-sm">Get seasonal menus, exclusive events, and member-only offers.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 bg-stone-700 border border-stone-600 text-white placeholder-stone-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-amber-400 transition"
              />
              <button className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-3 rounded-xl text-sm font-medium transition-colors shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6 border-t border-stone-800">
          <p className="text-stone-500 text-xs">© 2024 Saveur Restaurant. All rights reserved.</p>
          <p className="text-stone-500 text-xs flex items-center gap-1">
            Crafted with <Heart size={12} fill="currentColor" className="text-red-400" /> for extraordinary dining
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms', 'Cookies'].map(item => (
              <a key={item} href="#" className="text-stone-500 text-xs hover:text-amber-400 transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
