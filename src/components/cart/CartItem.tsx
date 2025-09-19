'use client';

import  {useCart}  from '@/context/cartContext';
import { CartItem as CartItemType } from '@/types/cart';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem = ({ item }: CartItemProps) => {
  const { removeFromCart } = useCart();

  return (
    <div className="flex items-center justify-between p-2 border-b border-gray-700">
      <div className="flex items-center space-x-3">
        <img src={item.poster_url} alt={item.title} className="w-12 h-16 object-cover rounded" />
        <div>
          <h4 className="font-semibold text-sm">{item.title}</h4>
          <p className="text-xs text-gray-400">Rp {item.price.toLocaleString('id-ID')}</p>
        </div>
      </div>
      <button onClick={() => removeFromCart(item.movie_id)} className="text-red-400 hover:text-red-600 transition-colors p-1 rounded-full">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};
