import { apiFetch } from "@/lib/api";
import { CartItem } from "@/types/cart";

interface TransactionResponse {
  snap_token: string;
  order_id: string;
}

export const createTransaction = async (
  cartItems: CartItem[]
): Promise<TransactionResponse> => {
  console.log("Mengirim item ke backend:", cartItems);
  const orderDetails = cartItems.map((item) => ({ movie_id: item.movie_id }));

  const data = await apiFetch<TransactionResponse>("/orders", {
    method: "POST",
    body: JSON.stringify({ orderDetails }),
  });

  console.log("Menerima respons dari backend:", data);
  return data;
};
