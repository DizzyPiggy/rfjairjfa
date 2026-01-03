import React from 'react';
import { Search, User, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MARQUEE_TEXT } from '../constants';

interface HeaderProps {
  onOpenCart: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCart }) => {
  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Marquee Bar */}
      <div className="bg-black text-white text-[10px] py-2 overflow-hidden whitespace-nowrap tracking-wider">
        <div className="inline-block animate-marquee">{MARQUEE_TEXT} • {MARQUEE_TEXT}</div>
      </div>

      {/* Main Header */}
      <div className="border-b border-gray-100">
        <div className="max-w-[1920px] mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Left: Gender Toggle */}
          <div className="hidden md:flex gap-6 text-xs tracking-widest font-medium">
            <Link to="/" className="text-black border-b border-black pb-0.5">MEN</Link>
            <Link to="/" className="text-gray-400 hover:text-black transition-colors">WOMEN</Link>
          </div>

          {/* Center: Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link to="/" className="text-3xl font-bold tracking-[0.2em]">END.</Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center bg-gray-50 px-3 py-2 rounded-sm w-64">
              <Search className="w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search menswear" 
                className="bg-transparent border-none outline-none text-xs ml-2 w-full placeholder-gray-500"
              />
            </div>
            <div className="flex items-center gap-4 text-gray-800">
              <button><User className="w-5 h-5 stroke-[1.5]" /></button>
              <button><Heart className="w-5 h-5 stroke-[1.5]" /></button>
              <button onClick={onOpenCart}><ShoppingBag className="w-5 h-5 stroke-[1.5]" /></button>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="hidden lg:flex justify-center h-12 items-center gap-8 text-[13px] font-medium text-gray-800">
          <Link to="/products" className="hover:underline underline-offset-4 decoration-1">All</Link>
          <Link to="/products" className="hover:underline underline-offset-4 decoration-1">Clothing</Link>
          <Link to="/products" className="hover:underline underline-offset-4 decoration-1">Footwear</Link>
          <Link to="/products" className="hover:underline underline-offset-4 decoration-1">Accessories</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;