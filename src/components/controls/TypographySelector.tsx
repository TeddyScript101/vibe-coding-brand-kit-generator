'use client';

import React from 'react';
import { useBrand } from '@/hooks/useBrand';
import { FONT_PAIRS } from '@/types';
import { ChevronDown, Type } from 'lucide-react';

export const TypographySelector = () => {
    const { brand, updateFont } = useBrand();

    return (
        <div className="w-full mb-8">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Typography</h3>

            <div className="grid grid-cols-1 gap-3">
                {FONT_PAIRS.map((pair) => (
                    <button
                        key={pair.id}
                        onClick={() => updateFont(pair)}
                        className={`
              flex items-center justify-between p-4 rounded-xl border text-left transition-all
              ${brand.fonts.id === pair.id
                                ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500'
                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}
            `}
                    >
                        <div className="flex-1">
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="text-sm font-medium text-gray-900">{pair.name}</span>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span style={{ fontFamily: pair.heading }}>Heading: {pair.heading}</span>
                                <span style={{ fontFamily: pair.body }}>Body: {pair.body}</span>
                            </div>
                        </div>
                        {brand.fonts.id === pair.id && (
                            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-sm" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};
