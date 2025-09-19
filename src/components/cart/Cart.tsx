'use client';

import { useCart } from '@/context/cartContext';
import { useCheckout } from '@/context/CheckoutContext';
import { CartItem } from './CartItem';

export const Cart = () => {
    const { cartItems, total } = useCart();
    const { isCheckingOut, checkout } = useCheckout();

    return (
        <div className="w-full md:w-80 lg:w-96 bg-gray-900 text-white flex flex-col p-4 rounded-lg shadow-2xl">
            <h3 className="text-xl font-bold border-b border-gray-700 pb-2 mb-4">Keranjang Belanja</h3>
            <div className="flex-grow overflow-y-auto pr-2">
                {cartItems.length > 0 ? (
                    cartItems.map(item => <CartItem key={item.movie_id} item={item} />)
                ) : (
                    <p className="text-gray-400 text-center mt-10">Keranjang masih kosong.</p>
                )}
            </div>
            <div className="mt-4 border-t border-gray-700 pt-4">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-lg font-bold text-cyan-400">Rp {total.toLocaleString('id-ID')}</span>
                </div>
                <button
                    onClick={checkout}
                    disabled={isCheckingOut || cartItems.length === 0}
                    className={`w-full py-3 px-4 rounded-lg font-bold text-white transition-all duration-300 ${isCheckingOut || cartItems.length === 0 ? 'bg-gray-600 cursor-not-allowed' : 'bg-cyan-600 hover:bg-cyan-700 shadow-lg'}`}
                >
                    {isCheckingOut ? 'Memproses...' : 'Checkout'}
                </button>
            </div>
        </div>
    );
};
