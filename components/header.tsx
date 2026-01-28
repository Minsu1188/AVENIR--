import { IconHeart, IconMail, IconShoppingBag } from '@tabler/icons-react';
import React from 'react';

export default function Header() {
    return (
        <header>
            <div className='flex justify-center m-7 gap-5 text-gray-900'>
                <ul className='flex gap-5 pt-3'>
                    <li> <a href="/">Home</a></li>
                    <li> <a href="/shop">Products</a></li>
                    <li> <a href="/seasonal">Seasonal</a></li>
                </ul>
                <div
                    className="bg-gray-400 text-white w-64 h-10 pt-0 flex items-end justify-center "
                    style={{ clipPath: 'polygon(0 0, 100% 0, 84% 100%, 16% 100%)' }} >
                    <h1 className="font-bold text-2xl"> AVENIR </h1>
                </div>
                <ul className='flex gap-5 pt-3'>
                    <li> <a href="/trending">Trending</a></li>
                    <li> <a href="/best-seller">Best Seller</a></li>
                </ul>

                <ul className="flex justify-end gap-5 pt-3">
                    <li> <a href="/fav"> <IconHeart /></a></li>
                    <li> <a href="/My-bag"> <IconShoppingBag /></a></li>
                </ul>


            </div>
        </header>
    )

};