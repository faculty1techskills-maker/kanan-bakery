import { useState } from 'react';
import { useBakery } from '../context/BakeryContext';

export function CartDrawer() {
  const {
    cart,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    incrementCartItem,
    decrementCartItem,
    placeWhatsAppOrder,
  } = useBakery();
  const [customerName, setCustomerName] = useState('');

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    placeWhatsAppOrder(customerName.trim() || 'WhatsApp Customer');
    setCustomerName('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-deep-cocoa/50 transition-opacity"
      />
      <div className="relative w-full max-w-md bg-surface-container-lowest h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
            <h2 id="cart-drawer-title" className="font-title text-title-lg text-primary">
              Your Bakery Basket
            </h2>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
              className="w-9 h-9 rounded-full bg-surface text-primary flex items-center justify-center hover:bg-secondary-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="py-6 flex flex-col gap-4">
            {cart.length === 0 ? (
              <p className="text-body-md text-outline text-center py-8">Your basket is empty.</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center justify-between gap-3 bg-surface-container-low p-3.5 rounded-md border border-outline-variant"
                >
                  <div>
                    <p className="font-title text-title-md text-primary">{item.name}</p>
                    <p className="text-body-sm text-outline tabular-nums">₹{item.price} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => decrementCartItem(item.productId)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="w-8 h-8 rounded-full bg-surface-container-lowest border border-outline-variant text-primary font-label cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-label text-label-md tabular-nums min-w-[20px] text-center">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => incrementCartItem(item.productId)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="w-8 h-8 rounded-full bg-secondary text-on-secondary font-label cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-outline-variant flex flex-col gap-4">
          {cart.length > 0 && (
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-outline">Your Name (for pickup / order tag)</span>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g., Priya Patel"
                className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-2 text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
              />
            </label>
          )}
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-on-surface">Total (Sample)</span>
            <span className="font-title text-title-lg text-primary tabular-nums">₹{cartTotal}</span>
          </div>
          <button
            type="button"
            onClick={handleCheckout}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-success text-on-success px-6 py-3.5 font-label text-label-lg shadow-md hover:opacity-95 transition-opacity cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span>Send Order via WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
