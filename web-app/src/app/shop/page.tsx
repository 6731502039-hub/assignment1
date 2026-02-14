"use client";

import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

const MOCK_PRODUCTS: Product[] = [
    { id: 1, name: "Wireless Headphones", price: 199.99, image: "", category: "Audio" },
    { id: 2, name: "Smart Watch", price: 249.50, image: "", category: "Wearables" },
    { id: 3, name: "Mechanical Keyboard", price: 120.00, image: "", category: "Accessories" },
    { id: 4, name: "Gaming Mouse", price: 59.99, image: "", category: "Accessories" },
    { id: 5, name: "HD Monitor", price: 350.00, image: "", category: "Displays" },
    { id: 6, name: "Laptop Stand", price: 25.00, image: "", category: "Accessories" },
];

export default function Shop() {
    const { addToCart } = useCart();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">All Products</h1>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {MOCK_PRODUCTS.map((product) => (
                        <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                    ))}
                </div>
            </main>
        </div>
    );
}
