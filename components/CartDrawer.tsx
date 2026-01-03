import React, { useEffect } from 'react';
import { Trash2, CreditCard, Lock, X } from 'lucide-react';
import { PRODUCTS } from '../constants';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const item = PRODUCTS[7]; // Mock item

  // Lock body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
        {/* Backdrop */}
        <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity" 
            onClick={onClose}
        ></div>

        {/* Drawer Panel */}
        <div className="relative w-full max-w-[500px] bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <button onClick={onClose} className="p-2 -ml-2 hover:bg-gray-50 rounded-full">
                    <X className="w-5 h-5 text-gray-800" />
                </button>
                <h2 className="text-xs font-bold tracking-widest uppercase flex-1 text-center pr-8">Your Cart (1)</h2>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex gap-6 mb-8">
                    <img src={item.image} alt={item.name} className="w-24 h-32 object-cover bg-gray-50" />
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="text-sm text-gray-900 leading-tight pr-4">{item.brand} {item.name}</h3>
                            <button className="text-gray-400 hover:text-black transition-colors"><Trash2 className="w-4 h-4"/></button>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">{item.color}</p>
                        <p className="text-xs text-gray-500 mb-4">Medium</p>
                        
                        <div className="flex justify-between items-end">
                            <div className="flex items-center border border-gray-200 h-8">
                                <button className="px-3 h-full text-gray-500 hover:bg-gray-50 text-xs">-</button>
                                <span className="px-3 h-full flex items-center text-xs font-medium">1</span>
                                <button className="px-3 h-full text-gray-500 hover:bg-gray-50 text-xs">+</button>
                            </div>
                            <p className="text-sm font-medium">${item.price.toFixed(2)}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Section */}
            <div className="border-t border-gray-100 p-6 bg-white space-y-4">
                <div className="bg-[#f0f9f4] text-[#1e583e] p-3 text-xs flex items-center gap-3 rounded-sm">
                    <span className="text-base">🚛</span>
                    <span>This order qualifies for <strong>free shipping</strong></span>
                </div>

                <div className="space-y-2 text-sm text-gray-600 pt-2">
                    <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span className="font-medium text-black">${item.price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Import Duties</span>
                        <span className="font-medium text-black">Paid</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Shipping:</span>
                        <span className="font-medium text-black uppercase">Free</span>
                    </div>
                </div>
                
                <div className="flex justify-between text-base font-bold text-black pt-4 border-t border-gray-100">
                    <span>Total:</span>
                    <span>${item.price.toFixed(2)}</span>
                </div>

                <div className="pt-2">
                     <button className="w-full flex justify-between items-center text-xs text-gray-500 hover:text-black mb-4 transition-colors">
                        <span className="flex items-center gap-2"><CreditCard className="w-4 h-4"/> Add promo code / gift card</span>
                        <span>+</span>
                     </button>

                    <button className="w-full bg-[#1a1a1a] text-white py-4 text-xs font-bold tracking-[0.15em] hover:bg-black transition-colors flex justify-center items-center gap-2">
                        <Lock className="w-3 h-3" /> CHECKOUT SECURELY
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default CartDrawer;