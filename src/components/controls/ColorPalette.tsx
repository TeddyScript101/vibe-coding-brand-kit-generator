'use client';

import React from 'react';
import { useBrand } from '@/hooks/useBrand';
import { BrandPalette } from '@/types';
import { Copy, RefreshCw } from 'lucide-react';

const ColorInput = ({
    label,
    colorKey,
    hex
}: {
    label: string;
    colorKey: keyof BrandPalette;
    hex: string
}) => {
    const { updateColor } = useBrand();

    const handleCopy = () => {
        navigator.clipboard.writeText(hex);
        // Could add toast notification here
    };

    return (
        <div className="flex items-center gap-3 mb-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group">
            <div className="relative w-10 h-10 rounded-full shadow-inner overflow-hidden flex-shrink-0 border border-gray-200">
                <input
                    type="color"
                    value={hex}
                    onChange={(e) => updateColor(colorKey, e.target.value)}
                    className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 cursor-pointer p-0 border-0"
                />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-500">{label}</p>
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={hex}
                        onChange={(e) => updateColor(colorKey, e.target.value)}
                        className="text-sm font-mono font-semibold text-gray-800 bg-transparent border-none p-0 focus:ring-0 w-20 uppercase"
                    />
                </div>
            </div>
            <button
                onClick={handleCopy}
                className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-white rounded-md opacity-0 group-hover:opacity-100 transition-all"
                title="Copy HEX"
            >
                <Copy className="w-4 h-4" />
            </button>
        </div>
    );
};

export const ColorPalette = () => {
    const { brand } = useBrand();

    return (
        <div className="w-full mb-8">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Color Palette</h3>
            </div>

            <div className="space-y-1">
                <ColorInput label="Primary" colorKey="primary" hex={brand.palette.primary.hex} />
                <ColorInput label="Secondary" colorKey="secondary" hex={brand.palette.secondary.hex} />
                <ColorInput label="Accent" colorKey="accent" hex={brand.palette.accent.hex} />
                <div className="h-px bg-gray-100 my-4" />
                <ColorInput label="Background" colorKey="background" hex={brand.palette.background.hex} />
                <ColorInput label="Surface" colorKey="surface" hex={brand.palette.surface.hex} />
                <ColorInput label="Text" colorKey="text" hex={brand.palette.text.hex} />
            </div>
        </div>
    );
};
