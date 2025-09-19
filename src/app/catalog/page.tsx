import ProductList from "@/components/catalog/ProductList";
import {Cart} from "@/components/cart/Cart";

export default function CatalogPage() {
    return (
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Movie Catalog</h1>
            <ProductList />
            <div className="fixed bottom-4 right-4">
                <Cart />
            </div>
        </main>
    );
}
