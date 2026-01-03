import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  const newInProducts = PRODUCTS.slice(0, 8);
  const sneakerProducts = PRODUCTS.filter(p => p.category === 'footwear').slice(0, 5);

  return (
    <main className="pb-20">
      
      {/* New In Section */}
      <section className="max-w-[1920px] mx-auto px-6 py-12">
        <div className="flex justify-between items-end mb-8">
            <h2 className="text-xl font-medium tracking-widest uppercase">New In</h2>
            <Link to="/products" className="text-xs underline underline-offset-4 decoration-1 hover:text-gray-600">View All</Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
          {newInProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Hero Banner */}
      <section className="w-full h-[600px] relative mt-10 mb-20">
        <img 
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Lifestyle Hero"
        />
        <div className="absolute inset-0 bg-black/10 flex flex-col justify-end p-12 md:p-24">
            <h2 className="text-white text-3xl font-bold tracking-widest uppercase mb-2">New Arrivals : Lifestyle</h2>
            <p className="text-white text-sm mb-8 opacity-90">Elevate your homeware at END.</p>
            <Link to="/products" className="bg-transparent border border-white text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-colors w-max">
                Shop Now
            </Link>
        </div>
      </section>

      {/* New in Sneakers */}
      <section className="max-w-[1920px] mx-auto px-6 py-12">
        <div className="flex justify-between items-end mb-8">
            <h2 className="text-xl font-medium tracking-widest uppercase">New in Sneakers</h2>
            <Link to="/products" className="text-xs underline underline-offset-4 decoration-1 hover:text-gray-600">View All</Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-4 gap-y-10">
            {sneakerProducts.map(product => (
                 <ProductCard key={`snkr-${product.id}`} product={product} />
            ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-[1920px] mx-auto px-6 py-12">
        <div className="flex justify-between items-end mb-8">
            <h2 className="text-xl font-medium tracking-widest uppercase">Features</h2>
            <Link to="/products" className="text-xs underline underline-offset-4 decoration-1 hover:text-gray-600">View All</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden mb-4">
                    <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Feature 1"/>
                </div>
                <p className="text-[10px] text-gray-500 mb-1">30/12/2025</p>
                <h3 className="text-sm font-medium uppercase tracking-wide">Stylist Picks: Winter Sale</h3>
            </div>
             <div className="group cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden mb-4">
                    <img src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Feature 2"/>
                </div>
                <p className="text-[10px] text-gray-500 mb-1">29/12/2025</p>
                <h3 className="text-sm font-medium uppercase tracking-wide">New In: Acne Studios SS26</h3>
            </div>
             <div className="group cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden mb-4">
                    <img src="https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Feature 3"/>
                </div>
                <p className="text-[10px] text-gray-500 mb-1">23/12/2025</p>
                <h3 className="text-sm font-medium uppercase tracking-wide">END.'s Community Moments 2025</h3>
            </div>
        </div>
      </section>

    </main>
  );
};

export default Home;