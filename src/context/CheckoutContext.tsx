'use client';

import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { useCart } from './cartContext';
import { createTransaction } from '@/services/paymentService';
import { loadSnapScript, payWithSnap } from '@/lib/midtrans';

interface CheckoutContextType {
  isCheckingOut: boolean;
  checkout: () => Promise<void>;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

export const CheckoutProvider = ({ children }: { children: ReactNode }) => {
  const { cartItems, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  
  const MIDTRANS_CLIENT_KEY = "Mid-client-cOGHfDAdrATPP7ag"; 
  useEffect(() => {
    loadSnapScript(MIDTRANS_CLIENT_KEY);
  }, []);

  const checkout = async () => {
    if (cartItems.length === 0) {
      alert("Keranjang Anda kosong!");
      return;
    }

    setIsCheckingOut(true);
    try {
      const transaction = await createTransaction(cartItems);
      
      if (transaction.snap_token) {
        payWithSnap(transaction.snap_token, {
          onSuccess: (result) => {
            alert("Pembayaran berhasil!");
            console.log(result);
            clearCart();
          },
          onPending: (result) => {
            alert("Menunggu pembayaran Anda!");
            console.log(result);
            clearCart();
          },
          onError: (result) => {
            alert("Pembayaran gagal!");
            console.log(result);
          },
          onClose: () => {
            alert('Anda menutup popup tanpa menyelesaikan pembayaran');
          }
        });
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Terjadi kesalahan saat checkout. Silakan coba lagi.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <CheckoutContext.Provider value={{ isCheckingOut, checkout }}>
      {children}
    </CheckoutContext.Provider>
  );
};

export const useCheckout = (): CheckoutContextType => {
  const context = useContext(CheckoutContext);
  if (context === undefined) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
};
