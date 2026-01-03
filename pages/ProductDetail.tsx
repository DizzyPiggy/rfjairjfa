import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';

interface ProductDetailProps {
    onOpenCart: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onOpenCart }) => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[7]; // Default to CDG jacket for visual accuracy
  const [selectedSize, setSelectedSize] = useState('MEDIUM');

  // Get recommendations (use the last 4 items we added to constants)
  const recommendations = PRODUCTS.slice(-4);

  return (
    <div className="max-w-[1920px] mx-auto px-6 py-12">
        <div className="text-[10px] text-gray-500 mb-8 breadcrumbs">
            <span>Mens</span>
            <span className="mx-2">›</span>
            <span>{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            
            {/* Left: Images Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-2">
                <img src={product.image} className="w-full aspect-[3/4] object-cover bg-gray-50" alt="Detail 1" />
                <img src={product.image} className="w-full aspect-[3/4] object-cover bg-gray-50 scale-x-[-1]" alt="Detail 2" />
                <div className="col-span-2">
                     <img src={product.image} className="w-full aspect-[16/10] object-cover object-top bg-gray-50" alt="Detail 3" />
                </div>
            </div>

            {/* Right: Product Info */}
            <div className="lg:col-span-5 relative">
                <div className="sticky top-32">
                    <h1 className="text-xl font-bold tracking-widest uppercase mb-1">{product.brand} {product.name}</h1>
                    <p className="text-sm text-gray-500 mb-4">{product.color}</p>
                    <p className="text-lg font-bold mb-8">${product.price}</p>

                    <div className="mb-8">
                        <div className="flex justify-between text-xs mb-3">
                            <span className="text-gray-500">Medium</span>
                            <span className="underline cursor-pointer">Size guide</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {['SMALL', 'MEDIUM', 'LARGE', 'X-LARGE'].map(size => (
                                <button 
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`py-3 text-[11px] font-bold tracking-wider border ${
                                        selectedSize === size 
                                        ? 'border-black bg-white text-black' 
                                        : 'border-gray-200 text-gray-500 hover:border-gray-400'
                                    }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="text-[11px] text-green-700 font-medium mb-4 text-center">
                        Order now to receive Wed 07 Jan - Thu 08 Jan. <br/>
                        We cover Import Duties - no hidden fees at checkout.
                    </div>

                    <div className="flex flex-col gap-3 mb-10">
                        <button 
                            onClick={onOpenCart}
                            className="w-full bg-[#1e1e1e] text-white py-4 text-xs font-bold tracking-[0.15em] hover:bg-black transition-colors"
                        >
                            ADD TO CART
                        </button>
                        <button className="w-full bg-gray-50 text-black py-4 text-xs font-bold tracking-[0.15em] hover:bg-gray-100 transition-colors flex justify-center items-center gap-2">
                            ADD TO WISHLIST
                        </button>
                    </div>

                    {/* Accordion/Details */}
                    <div className="border-t border-gray-200">
                        <div className="flex gap-8 text-[11px] font-bold tracking-widest uppercase py-4 border-b border-black">
                            <button>Description</button>
                            <button className="text-gray-400">Sizing</button>
                            <button className="text-gray-400">Shipping</button>
                            <button className="text-gray-400">Returns</button>
                        </div>
                        <div className="py-6 text-sm font-light text-gray-600 space-y-4 leading-relaxed">
                            <p>The <strong>{product.brand}</strong> x K-Way Jacket brings together the playful spirit of CdG's iconic heart motif with the technical ease of K-Way's heritage outerwear. Cut from lightweight, water-repellent nylon, it delivers packable practicality without losing its graphic edge.</p>
                            
                            <ul className="list-disc pl-5 space-y-1 mt-4 text-black text-xs">
                                <li>100% Nylon</li>
                                <li>Adjustable Hood</li>
                                <li>Front Zip Closure</li>
                                <li>2 Side Pockets</li>
                                <li>Printed Co-Branding</li>
                                <li>Made in Japan</li>
                            </ul>
                            
                            <div className="mt-4 pt-4 space-y-2">
                                <a href="#" className="block text-xs underline decoration-1 underline-offset-4 text-black">Shop All {product.brand}</a>
                                <a href="#" className="block text-xs underline decoration-1 underline-offset-4 text-black">Shop All Men's Jackets</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* You Might Also Like Section */}
        <section className="border-t border-gray-100 pt-16">
            <h2 className="text-center text-sm font-bold tracking-widest uppercase mb-12">You Might Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
                {recommendations.map(item => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </section>
    </div>
  );
};

export default ProductDetail;