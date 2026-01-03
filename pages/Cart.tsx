import React from 'react';
import { Trash2, CreditCard, Lock } from 'lucide-react';
import { PRODUCTS } from '../constants';

const Cart: React.FC = () => {
  // Simulate a cart item
  const item = PRODUCTS[7]; 

  return (
    <div className="max-w-[600px] mx-auto px-6 py-12 min-h-[60vh]">
        <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
            <h1 className="text-sm font-bold tracking-widest uppercase">Your Cart (1)</h1>
            <button className="text-2xl font-light">&times;</button>
        </div>

        <div className="flex gap-6 mb-8">
            <img src={item.image} alt={item.name} className="w-24 h-32 object-cover bg-gray-100" />
            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h3 className="text-sm text-gray-900">{item.brand} {item.name}</h3>
                    <button className="text-gray-300 hover:text-gray-500"><Trash2 className="w-4 h-4"/></button>
                </div>
                <p className="text-sm text-gray-500 mt-1">{item.color}</p>
                <p className="text-sm text-gray-900 mt-1">Medium</p>
                
                <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center border border-gray-200">
                        <button className="px-3 py-1 text-gray-500 hover:bg-gray-50">-</button>
                        <span className="px-3 py-1 text-sm font-medium">1</span>
                        <button className="px-3 py-1 text-gray-500 hover:bg-gray-50">+</button>
                    </div>
                    <p className="font-bold">${item.price.toFixed(2)}</p>
                </div>
            </div>
        </div>

        <div className="bg-[#f0f9f4] text-[#1e583e] p-4 text-sm flex items-center gap-3 rounded-sm mb-8">
             <span className="text-lg">🚛</span>
             <span>This order qualifies for <strong>free shipping</strong></span>
        </div>

        <div className="space-y-3 text-sm text-gray-900 mb-8 border-t border-gray-100 pt-6">
            <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-medium">${item.price.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
                <span>Import Duties</span>
                <span className="font-medium">Paid</span>
            </div>
             <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="font-medium uppercase">Free</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-4 border-t border-gray-100 mt-4">
                <span>Total:</span>
                <span>${item.price.toFixed(2)}</span>
            </div>
        </div>

        <div className="mb-8">
             <button className="w-full flex justify-between items-center py-3 border-b border-gray-200 text-sm">
                <span className="flex items-center gap-2"><CreditCard className="w-4 h-4"/> Add promo code / gift card</span>
                <span>+</span>
             </button>
        </div>

        <button className="w-full bg-[#1a1a1a] text-white py-4 text-xs font-bold tracking-[0.15em] hover:bg-black transition-colors flex justify-center items-center gap-2">
            <Lock className="w-3 h-3" /> CHECKOUT SECURELY
        </button>
    </div>
  );
};

export default Cart;