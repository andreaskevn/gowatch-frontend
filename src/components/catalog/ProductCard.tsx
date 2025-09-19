import { Product } from "@/types/product";
import { useCart } from "@/context/cartContext";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();

    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition"
        >
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden">
                <img
                    src={product.poster_url}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80"></div>
                <span className="absolute left-2 top-2 rounded-full bg-cyan-600 px-3 py-1 text-xs font-medium text-white shadow">
                    {product.genre || "Movie"}
                </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                    <h2 className="mb-1 line-clamp-1 text-lg font-semibold text-gray-900">
                        {product.title}
                    </h2>
                    <p className="mb-3 line-clamp-2 text-sm text-gray-600">
                        {product.description}
                    </p>
                </div>

                <div className="mt-2">
                    <p className="mb-3 text-lg font-bold text-cyan-600">
                        Rp {product.price.toLocaleString("id-ID")}
                    </p>
                    <button
                        onClick={() => addToCart(product)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 font-semibold text-white transition hover:bg-cyan-700"
                    >
                        <ShoppingCart className="h-5 w-5" />
                        Tambah ke Keranjang
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
