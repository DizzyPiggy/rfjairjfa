import React from 'react';
import { MessageSquare } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100 mt-20 text-sm">
      <div className="max-w-[1920px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div>
            <h3 className="font-bold tracking-widest mb-6 text-xs uppercase">About</h3>
            <ul className="space-y-3 text-gray-500 font-light">
              <li><a href="#" className="hover:text-black">Our Purpose</a></li>
              <li><a href="#" className="hover:text-black">Careers</a></li>
              <li><a href="#" className="hover:text-black">Affiliates</a></li>
              <li><a href="#" className="hover:text-black">Press</a></li>
              <li><a href="#" className="hover:text-black">Stores</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold tracking-widest mb-6 text-xs uppercase">Customer Service</h3>
            <ul className="space-y-3 text-gray-500 font-light">
              <li><a href="#" className="hover:text-black">Help</a></li>
              <li><a href="#" className="hover:text-black">Shipping</a></li>
              <li><a href="#" className="hover:text-black">Returns</a></li>
              <li><a href="#" className="hover:text-black">Payments</a></li>
              <li><a href="#" className="hover:text-black">Your Order</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold tracking-widest mb-6 text-xs uppercase">Contact Us</h3>
            <ul className="space-y-3 text-gray-500 font-light">
              <li><a href="#" className="hover:text-black">Email us</a></li>
            </ul>
          </div>
          <div>
             <div className="flex items-start gap-3 mb-6">
                <div className="bg-black text-white px-2 py-1 font-bold text-xs">END.</div>
                <span className="font-medium">Our Apps</span>
             </div>
             <div className="flex items-start gap-3">
                <div className="border border-gray-300 px-2 py-1 rounded-sm">
                    <div className="w-6 h-4 bg-gray-200"></div>
                </div>
                <span className="font-medium">Gift Cards</span>
             </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-8 mb-4 md:mb-0">
            <span className="text-2xl font-bold tracking-[0.2em]">END.</span>
            <div className="hidden md:flex gap-4 text-gray-500 text-xs">
                <a href="#">Terms & Conditions</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Other Policies</a>
                <a href="#">Sitemap</a>
            </div>
          </div>
          
          <div className="text-gray-400 text-[10px] text-right">
            <p>Copyright © Ashworth and Parker Limited (t/a END.) 2026 | All Rights Reserved</p>
            <p>Company registration number: 06866013 | VAT number: GB 389764913</p>
          </div>
        </div>
      </div>
      
      {/* Floating Chat Bubble */}
      <button className="fixed bottom-8 right-8 bg-black text-white p-4 rounded-full shadow-lg hover:scale-105 transition-transform z-40">
        <MessageSquare className="w-6 h-6 fill-current" />
      </button>
    </footer>
  );
};

export default Footer;