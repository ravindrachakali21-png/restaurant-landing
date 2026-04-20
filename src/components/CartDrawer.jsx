import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { cart, dispatch, total, count } = useCart();

  const close = () => dispatch({ type: 'SET_OPEN', value: false });

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${cart.isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={close}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl cart-drawer flex flex-col
          ${cart.isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-amber-500" />
            <h2 className="font-display text-xl font-bold text-stone-800">Your Order</h2>
            {count > 0 && (
              <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{count}</span>
            )}
          </div>
          <button onClick={close} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <X size={20} className="text-stone-600" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center">
                <ShoppingBag size={40} className="text-amber-300" />
              </div>
              <div>
                <p className="font-semibold text-stone-700 text-lg">Your cart is empty</p>
                <p className="text-stone-400 text-sm mt-1">Add some delicious items from our menu!</p>
              </div>
              <button
                onClick={close}
                className="bg-amber-500 text-white px-6 py-2.5 rounded-full font-medium hover:bg-amber-600 transition-colors text-sm"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cart.items.map(item => (
                <div key={item.id} className="flex gap-3 bg-stone-50 rounded-2xl p-3 group">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-stone-800 text-sm leading-tight line-clamp-2">{item.name}</p>
                      <button
                        onClick={() => dispatch({ type: 'REMOVE_ITEM', id: item.id })}
                        className="text-stone-300 hover:text-red-400 transition-colors shrink-0 p-0.5"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-amber-600 font-bold text-sm mt-1">${item.price.toFixed(2)}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty - 1 })}
                          className="w-7 h-7 rounded-full bg-white border border-stone-200 flex items-center justify-center hover:border-amber-400 hover:text-amber-600 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-semibold w-5 text-center">{item.qty}</span>
                        <button
                          onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty + 1 })}
                          className="w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center hover:bg-amber-600 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="text-stone-700 font-semibold text-sm">
                        ${(item.price * item.qty).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div className="border-t border-stone-100 px-6 py-5 flex flex-col gap-4">
            {/* Price breakdown */}
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal ({count} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Service charge (5%)</span>
                <span>${(total * 0.05).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Tax (8%)</span>
                <span>${(total * 0.08).toFixed(2)}</span>
              </div>
              <div className="h-px bg-stone-100 my-1" />
              <div className="flex justify-between font-bold text-stone-800 text-base">
                <span>Total</span>
                <span className="text-amber-600">${(total * 1.13).toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg active:scale-95">
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => dispatch({ type: 'CLEAR' })}
              className="w-full text-stone-400 hover:text-red-400 text-sm transition-colors py-1"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
