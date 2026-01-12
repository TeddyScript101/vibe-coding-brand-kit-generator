'use client';

import React from 'react';
import { useBrand } from '@/hooks/useBrand';
import { ArrowRight, Play } from 'lucide-react';

export const DummyHero = () => {
    const { brand } = useBrand();

    return (
        <div
            className="w-full py-20 px-6 relative overflow-hidden"
            style={{ backgroundColor: brand.palette.background.hex }}
        >
            {/* Decorative blobs */}
            <div
                className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-10 pointer-events-none transform translate-x-1/3 -translate-y-1/3"
                style={{ backgroundColor: brand.palette.primary.hex }}
            />
            <div
                className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-10 pointer-events-none transform -translate-x-1/3 translate-y-1/3"
                style={{ backgroundColor: brand.palette.secondary.hex }}
            />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 border"
                    style={{
                        backgroundColor: brand.palette.surface.hex,
                        color: brand.palette.secondary.hex,
                        borderColor: brand.palette.surface.hex,
                        fontFamily: brand.fonts.body
                    }}
                >
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: brand.palette.secondary.hex }} />
                    <span>v2.0 is now live</span>
                </div>

                <h1
                    className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight"
                    style={{
                        color: brand.palette.text.hex,
                        fontFamily: brand.fonts.heading
                    }}
                >
                    Build something <br />
                    <span className="text-transparent bg-clip-text" style={{
                        backgroundImage: `linear-gradient(to right, ${brand.palette.primary.hex}, ${brand.palette.accent.hex})`
                    }}>
                        extraordinary.
                    </span>
                </h1>

                <p
                    className="text-lg md:text-xl opacity-70 mb-10 max-w-2xl mx-auto"
                    style={{
                        color: brand.palette.text.hex,
                        fontFamily: brand.fonts.body
                    }}
                >
                    Launch your next big idea with a platform that grows with you. Scales dynamically, performs instantly, and looks beautiful.
                </p>

                <div className="flex items-center justify-center gap-4">
                    <button
                        className="px-8 py-4 text-base font-bold rounded-xl shadow-xl transition-transform hover:scale-105 active:scale-95 flex items-center gap-2"
                        style={{
                            backgroundColor: brand.palette.primary.hex,
                            color: '#ffffff',
                            fontFamily: brand.fonts.body
                        }}
                    >
                        Start Building
                        <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                        className="px-8 py-4 text-base font-bold rounded-xl border-2 transition-transform hover:bg-gray-50 active:scale-95 flex items-center gap-2"
                        style={{
                            borderColor: brand.palette.surface.hex,
                            color: brand.palette.text.hex,
                            fontFamily: brand.fonts.body
                        }}
                    >
                        <Play className="w-4 h-4 fill-current" />
                        Watch Demo
                    </button>
                </div>
            </div>
        </div>
    );
};
