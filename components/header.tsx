import { IconHeart, IconMail, IconShoppingBag } from '@tabler/icons-react';
import React from 'react';

export default function Header() {
    return (
        <header>
            <nav className="flex items-center justify-between px-10 py-4 bg-[#020617]/40 backdrop-blur-md border border-white/5 rounded-2xl mx-6 mt-6 shadow-2xl">
                <ul className="flex gap-8 text-gray-400 text-sm font-medium">
                    <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                    <li><a href="/shop" className="hover:text-white transition-colors">Products</a></li>
                    <li><a href="/seasonal" className="hover:text-white transition-colors">Seasonal</a></li>
                </ul>

                <div
                    className="relative flex items-center justify-center w-64 h-12 bg-linear-to-b from-white/10 to-transparent border border-white/10 shadow-inner"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 15% 100%)' }} >
                    <h1 className="text-white font-bold text-xl tracking-tighter italic">
                        AVENIR
                    </h1>
                
                    <div className="absolute top-0 w-full h-px bg-linear-to-r from-transparent via-white/30 to-transparent"></div>
                </div>

                {/* Баруун талын цэс & Sign Up */}
                <div className="flex items-center gap-2">
                    <ul className="flex gap-4 text-gray-400 text-sm font-medium">
                        <li><a href="/trending" className="hover:text-white transition-colors">Trending</a></li>
                        <li><a href="/best-seller" className="hover:text-white transition-colors">Best Seller</a></li>
                        <li> <a href="/fav"> <IconHeart /></a></li>
                        <li> <a href="/My-bag"> <IconShoppingBag /></a></li>
                    </ul>

                    <button className="px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm rounded-full transition-all shadow-lg">
                        Sign up
                    </button>
                </div>
            </nav>

        </header >
    )

};