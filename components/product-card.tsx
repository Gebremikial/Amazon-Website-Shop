'use client';

import * as React from 'react';
import Link from 'next/link';
import { Product } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useAppDispatch } from '@/lib/redux/hooks';
import { addToCart } from '@/lib/redux/slices/cartSlice';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [isAdded, setIsAdded] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Fix hydration mismatch by only enabling specific UI logic after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Stop the Link from triggering
    dispatch(addToCart({
      id: product.id,
      title: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      category: product.category,
    }));
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  // If not mounted, we render a consistent shell to prevent mismatch
  // but keep the layout stable.
  const displayRating = mounted ? product.rating : Math.floor(product.rating);

  return (
    <Link href={`/product/${product.id}`} className="h-full">
      <div className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all h-full flex flex-col">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-secondary h-48 md:h-56 flex items-center justify-center">
          <div className="w-full h-full relative">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              priority={false}
            />
          </div>
          {discountPercent > 0 && (
            <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-lg">
              -{discountPercent}%
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-foreground line-clamp-2 text-sm md:text-base mb-2">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 md:w-4 md:h-4 ${
                    i < Math.floor(displayRating) 
                      ? 'fill-primary text-primary' 
                      : 'text-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {product.rating} ({product.reviewCount})
            </span>
          </div>

          {/* Price Section */}
          <div className="mb-3 flex-grow">
            <div className="flex items-baseline gap-2">
              <span className="text-lg md:text-xl font-bold text-foreground">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={handleAddToCart}
            className={`w-full transition-all duration-300 ${
              isAdded ? 'bg-green-600 hover:bg-green-700' : ''
            }`}
            variant={isAdded ? 'default' : 'outline'}
          >
            <ShoppingCart className={`w-4 h-4 mr-1 ${isAdded ? 'animate-bounce' : ''}`} />
            {isAdded ? 'Added!' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </Link>
  );
}