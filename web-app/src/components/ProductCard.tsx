import { Product } from '@/types';
import Image from 'next/image';

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
    return (
        <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all hover:shadow-xl dark:bg-gray-800">
            <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
                {/* Placeholder for image, using a colored div for now mostly */}
                <div className="flex h-full w-full items-center justify-center bg-indigo-100 text-4xl dark:bg-indigo-900">
                    {product.name.charAt(0)}
                </div>
            </div>
            <div className="flex flex-1 flex-col p-4">
                <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-white">
                    {product.name}
                </h3>
                <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                    {product.category}
                </p>
                <div className="mt-auto flex items-center justify-between">
                    <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                        ${product.price.toFixed(2)}
                    </span>
                    <button
                        onClick={() => onAddToCart(product)}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 active:bg-indigo-700"
                    >
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
}
