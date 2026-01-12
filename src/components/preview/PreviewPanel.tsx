'use client';

import React from 'react';
import { DummyNavbar } from './DummyNavbar';
import { DummyHero } from './DummyHero';
import { DummyFeatures } from './DummyFeatures';
import { DummyContact } from './DummyContact';
import { useBrand } from '@/hooks/useBrand';

export const PreviewPanel = () => {
    const { brand } = useBrand();

    return (
        <div className="h-full bg-gray-100 flex items-center justify-center p-8 overflow-hidden">
            {/* Browser Frame */}
            <div className="w-full h-full max-w-[1400px] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col border border-gray-300">

                {/* Browser Header */}
                <div className="h-10 bg-gray-50 border-b border-gray-200 flex items-center px-4 gap-2 flex-shrink-0">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                        <div className="w-3 h-3 rounded-full bg-green-400/80" />
                    </div>
                    <div className="flex-1 text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-md bg-white border border-gray-200 text-xs text-gray-400 font-medium">
                            <span className="w-2 h-2 rounded-full bg-green-500" />
                            preview.brandkit.ai
                        </div>
                    </div>
                </div>

                {/* Content - Scrollable */}
                <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200"
                    style={{ fontFamily: brand.fonts.body }}
                >
                    <DummyNavbar />
                    <DummyHero />
                    <DummyFeatures />
                    <DummyContact />

                    {/* Footer Placeholder */}
                    <div
                        className="py-8 text-center text-sm opacity-50"
                        style={{
                            backgroundColor: brand.palette.background.hex,
                            color: brand.palette.text.hex
                        }}
                    >
                        © 2024 BrandName Inc. All rights reserved.
                    </div>
                </div>

            </div>
        </div>
    );
};
