import { useState, useMemo } from 'react';
import { Search, ShoppingCart, Star, Plus, Check, Leaf } from 'lucide-react';
import { menuItems, categories } from '../data/data';
import { useCart } from '../context/CartContext';
import { useScrollAnimation, useScrollAnimationMultiple } from '../hooks/useScrollAnimation';

function MenuCard({ item }) {
  const { cart, dispatch } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = cart.items.find(i => i.id === item.id);

  const handleAdd = () => {
    dispatch({ type: 'ADD_ITEM', item });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="animate-on-scroll bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="relative overflow-hidden h-52">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {item.badge && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {item.badge}
          </span>
        )}
        {item.veg && (
          <span className="absolute top-3 right-3 bg-green-500/90 text-white w-7 h-7 rounded-full flex items-center justify-center">
            <Leaf size={14} />
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-display font-semibold text-lg text-stone-800 leading-tight">{item.name}</h3>
          <div className="flex items-center gap-1 shrink-0 ml-2">
            <Star size={13} fill="#f59e0b" className="text-amber-500" />
            <span className="text-xs text-stone-500 font-medium">{item.rating}</span>
          </div>
        </div>

        <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-amber-600">${item.price.toFixed(2)}</span>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300
              ${added ? 'bg-green-500 text-white' : inCart ? 'bg-amber-100 text-amber-700 hover:bg-amber-500 hover:text-white' : 'bg-amber-500 text-white hover:bg-amber-600'}`}
          >
            {added ? <><Check size={14} /> Added</> : inCart ? <><Plus size={14} /> Add More</> : <><Plus size={14} /> Add</>}
          </button>
        </div>

        {inCart && (
          <p className="text-xs text-amber-600 mt-2 font-medium">✓ {inCart.qty} in cart</p>
        )}
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const headingRef = useScrollAnimation();
  const gridRef = useScrollAnimationMultiple();

  const filtered = useMemo(() => {
    return menuItems.filter(item => {
      const matchCat = activeCategory === 'All' || item.category === activeCategory;
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      const matchVeg = !vegOnly || item.veg;
      return matchCat && matchSearch && matchVeg;
    });
  }, [activeCategory, search, vegOnly]);

  return (
    <section id="menu" className="py-20 px-4 md:px-8 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="animate-on-scroll text-center mb-12">
          <p className="text-amber-500 font-medium uppercase tracking-widest text-sm mb-2">Our Menu</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 mb-4">
            Crafted with Passion
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            Each dish is a celebration of seasonal ingredients, classical technique, and creative flair.
          </p>
        </div>

        {/* Search + Veg Toggle */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search dishes, ingredients..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition"
            />
          </div>
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all
              ${vegOnly ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-stone-200 text-stone-600 hover:border-green-400'}`}
          >
            <Leaf size={15} />
            Veg Only
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 flex-wrap mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200
                ${activeCategory === cat
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-200'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-amber-400 hover:text-amber-600'}`}
            >
              {cat}
              <span className="ml-1.5 text-xs opacity-70">
                ({cat === 'All' ? menuItems.length : menuItems.filter(i => i.category === cat).length})
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-stone-400">
            <ShoppingCart size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">No dishes found</p>
            <p className="text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(item => <MenuCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </section>
  );
}
