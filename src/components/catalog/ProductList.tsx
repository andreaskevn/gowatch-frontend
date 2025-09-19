"use client";

import { useEffect, useState } from "react";
import { getMovies } from "@/services/productService";
import ProductCard from "./ProductCard";
import { Product } from "@/types/product";

export default function ProductList() {
    const [movies, setMovies] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getMovies()
            .then((data) => setMovies(data))
            .catch((err) => console.error("Error fetching movies:", err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p className="text-center mt-10">Loading movies...</p>;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
                <ProductCard key={movie.movie_id} product={movie} />
            ))}
        </div>
    );
}
