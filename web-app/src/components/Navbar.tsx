"use client";

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const { totalItems, toggleCart } = useCart();
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-700 dark:bg-gray-900/80">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-2xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
                        Ohmmy's respiratory
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link
                        href="/"
                        className={`text-sm font-medium transition-colors hover:text-indigo-600 ${pathname === '/' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-700 dark:text-gray-200'
                            }`}
                    >
                        Home
                    </Link>
                    <Link
                        href="/shop"
                        className={`text-sm font-medium transition-colors hover:text-indigo-600 ${pathname === '/shop' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-700 dark:text-gray-200'
                            }`}
                    >
                        Shop
                    </Link>
                </nav>

                <button
                    onClick={toggleCart}
                    className="group flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-300 dark:hover:bg-indigo-900/50"
                >
                    <span className="text-xl">🛒</span>
                    <span className="font-semibold">{totalItems}</span>
                </button>
            </div>
        </header>
    );
}
