'use client';

import React from 'react';
import { useBrand } from '@/hooks/useBrand';
import { Menu } from 'lucide-react';

export const DummyNavbar = () => {
    const { brand } = useBrand();

    return (
        <nav
            className="px-6 py-4 flex items-center justify-between border-b"
            style={{
                backgroundColor: brand.palette.background.hex,
                borderColor: brand.palette.surface.hex
            }}
        >
            <div className="flex items-center gap-2">
                {brand.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={brand.logo} alt="Brand Logo" className="h-8 w-auto object-contain" />
                ) : (
                    <div
                        className="h-8 w-8 rounded-lg flex items-center justify-center font-bold text-white"
                        style={{ backgroundColor: brand.palette.primary.hex }}
                    >
                        B
                    </div>
                )}
                <span
                    className="font-bold text-xl"
                    style={{
                        color: brand.palette.text.hex,
                        fontFamily: brand.fonts.heading
                    }}
                >
                    BrandName
                </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
                {['Product', 'Solutions', 'Resources', 'Pricing'].map((item) => (
                    <a
                        key={item}
                        href="#"
                        className="text-sm font-medium transition-opacity hover:opacity-70"
                        style={{
                            color: brand.palette.text.hex,
                            fontFamily: brand.fonts.body
                        }}
                    >
                        {item}
                    </a>
                ))}
            </div>

            <div className="flex items-center gap-4">
                <button
                    className="hidden md:block px-4 py-2 text-sm font-medium rounded-lg transition-transform active:scale-95"
                    style={{
                        color: brand.palette.text.hex,
                        fontFamily: brand.fonts.body
                    }}
                >
                    Log in
                </button>
                <button
                    className="px-4 py-2 text-sm font-bold rounded-lg shadow-lg shadow-blue-500/20 transition-transform active:scale-95"
                    style={{
                        backgroundColor: brand.palette.primary.hex,
                        color: '#ffffff', // Always white for primary buttons? Or calculate contrast
                        fontFamily: brand.fonts.body
                    }}
                >
                    Get Started
                </button>
            </div>
        </nav>
    );
};
