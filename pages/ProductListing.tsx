import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { ChevronDown, ChevronRight } from 'lucide-react';

const FilterSection: React.FC<{ title: string; count?: number }> = ({ title, count }) => (
    <div className="py-4 border-b border-gray-100 flex justify-between items-center cursor-pointer group">
        <span className="text-[11px] font-bold tracking-widest uppercase text-gray-800">{title}</span>
        <ChevronDown className="w-3 h-3 text-gray-400" />
    </div>
);

const ProductListing: React.FC = () => {
  return (
    <div className="max-w-[1920px] mx-auto px-6 py-8">
        <div className="flex gap-12">
            
            {/* Sidebar Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-32 h-[calc(100vh-8rem)] overflow-y-auto pr-4 scrollbar-hide">
                <div className="mb-8">
                    <h3 className="text-[11px] font-bold tracking-widest uppercase mb-4">Brand</h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                        {['A.P.C.', 'Acne Studios', 'adidas', 'Nike', 'Stone Island', 'Salomon', 'Comme des Garçons'].map(b => (
                            <label key={b} className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" className="w-3 h-3 border-gray-300 rounded-none checked:bg-black checked:border-black accent-black" />
                                <span className="text-xs text-gray-600">{b}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <FilterSection title="Department" />
                <FilterSection title="Footwear Style" />
                <FilterSection title="Colour" />
                <FilterSection title="Footwear Size" />
                <FilterSection title="Price" />
            </aside>

            {/* Main Grid */}
            <div className="flex-1">
                <div className="flex justify-between items-center mb-6">
                    <span className="text-xs text-gray-500">{PRODUCTS.length} products</span>
                    <div className="flex gap-4 text-xs font-medium">
                        <button className="flex items-center gap-1">View <ChevronDown className="w-3 h-3"/></button>
                        <button className="flex items-center gap-1">Featured <ChevronDown className="w-3 h-3"/></button>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
                    {PRODUCTS.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                    {PRODUCTS.map(product => (
                        <ProductCard key={`dup-${product.id}`} product={product} />
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};

export default ProductListing;