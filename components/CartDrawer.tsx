
import React from 'react';
import { useCart } from '../contexts/CartContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, totalPrice, clearCart } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-background-dark border-l border-border-dark shadow-2xl flex flex-col animate-fade-in-right">
        <div className="p-6 border-b border-border-dark flex justify-between items-center">
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Your Selection</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 opacity-50">
              <span className="material-symbols-outlined text-6xl">shopping_basket</span>
              <p className="text-xl font-light">Your basket is currently empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-surface-dark border border-border-dark group">
                <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                <div className="flex-grow">
                  <h4 className="text-white font-bold">{item.name}</h4>
                  <p className="text-primary font-black text-sm">{item.price}</p>
                  <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-600 hover:text-primary self-start transition-colors"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-8 border-t border-border-dark bg-surface-darker flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 uppercase tracking-widest text-sm font-bold">Total Amount</span>
              <span className="text-2xl font-black text-white">₦ {totalPrice.toLocaleString()}</span>
            </div>
            <button 
              onClick={() => { alert('Ordering feature coming soon! Thank you.'); clearCart(); onClose(); }}
              className="w-full py-5 bg-primary hover:bg-red-700 text-white font-black rounded-2xl uppercase tracking-[0.2em] shadow-xl shadow-primary/20 transition-all active:scale-95"
            >
              Checkout Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
