"use client";

import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

export default function CartSidebar() {
    const { cart, removeFromCart, totalPrice, isCartOpen, closeCart } = useCart();
    const router = useRouter();

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm transition-opacity" onClick={closeCart}>
            <div
                className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl dark:bg-gray-800"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b pb-4 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Shopping Cart</h2>
                    <button
                        onClick={closeCart}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                    >
                        ✕
                    </button>
                </div>

                <div className="mt-8 space-y-4">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center space-y-4 py-12 text-center">
                            <span className="text-4xl">🛒</span>
                            <p className="text-gray-500 dark:text-gray-400">Your cart is empty.</p>
                            <button
                                onClick={closeCart}
                                className="text-indigo-600 hover:underline dark:text-indigo-400"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="flex justify-between items-center rounded-lg border border-gray-100 bg-gray-50 p-4 transition hover:border-gray-200 dark:border-gray-700 dark:bg-gray-700/50">
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white">{item.name}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        ${item.price.toFixed(2)} x {item.quantity}
                                    </p>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="rounded-md border border-red-200 px-3 py-1 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-red-900/30 dark:text-red-400 dark:hover:bg-red-900/20"
                                >
                                    Remove
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="mt-8 border-t border-gray-100 pt-4 dark:border-gray-700">
                        <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                            <span>Total</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={() => {
                                closeCart();
                                router.push('/checkout');
                            }}
                            className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-500 hover:shadow-indigo-300 active:scale-[0.98] dark:shadow-none"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
