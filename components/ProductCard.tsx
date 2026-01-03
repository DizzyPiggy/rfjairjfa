import React from 'react';
import { Product } from '../types';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group block cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.tag && (
            <span className="absolute top-2 left-2 flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase">
                <span className="w-1.5 h-1.5 bg-black"></span>
                {product.tag}
            </span>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-light text-gray-900">{product.brand}</h3>
        <p className="text-xs text-gray-500 font-light truncate">{product.name}</p>
        <p className="text-xs text-gray-500 font-light">{product.color}</p>
        <p className="text-sm font-normal text-gray-900 mt-2">${product.price}</p>
      </div>
    </Link>
  );
};

export default ProductCard;