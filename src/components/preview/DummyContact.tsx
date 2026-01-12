'use client';

import React from 'react';
import { useBrand } from '@/hooks/useBrand';

export const DummyContact = () => {
    const { brand } = useBrand();

    return (
        <div
            className="py-20 px-6"
            style={{ backgroundColor: brand.palette.background.hex }}
        >
            <div
                className="max-w-4xl mx-auto rounded-3xl p-12 text-center"
                style={{
                    background: `linear-gradient(135deg, ${brand.palette.primary.hex}, ${brand.palette.secondary.hex})`
                }}
            >
                <h2
                    className="text-3xl md:text-4xl font-bold mb-6 text-white"
                    style={{ fontFamily: brand.fonts.heading }}
                >
                    Ready to get started?
                </h2>
                <p
                    className="text-white/80 mb-8 max-w-xl mx-auto text-lg"
                    style={{ fontFamily: brand.fonts.body }}
                >
                    Join thousands of developers building the future today. No credit card required.
                </p>

                <div className="flex flex-col md:flex-row gap-4 justify-center max-w-md mx-auto">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-6 py-3 rounded-xl border-0 focus:ring-2 focus:ring-white/50 bg-white/10 text-white placeholder:text-white/60 backdrop-blur-sm"
                        style={{ fontFamily: brand.fonts.body }}
                    />
                    <button
                        className="px-8 py-3 rounded-xl font-bold shadow-lg transition-transform hover:scale-105 active:scale-95"
                        style={{
                            backgroundColor: brand.palette.accent.hex,
                            color: '#ffffff', // Assuming accent is dark enough or light enough? 
                            // Ideally we'd calculate contrast, but for now assuming white text on accent
                            fontFamily: brand.fonts.body
                        }}
                    >
                        Subscribe
                    </button>
                </div>
            </div>
        </div>
    );
};
