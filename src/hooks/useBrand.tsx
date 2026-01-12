'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrandState, BrandPalette, FontPair, INITIAL_STATE, BrandColor, INITIAL_PALETTE } from '@/types';
import { hexToRgb } from '@/utils/colorUtils';
import ColorThief from 'colorthief';

interface BrandContextType {
    brand: BrandState;
    setLogo: (logoUrl: string) => void;
    updateColor: (key: keyof BrandPalette, hex: string) => void;
    updateFont: (fontPair: FontPair) => void;
    extractColorsFromLogo: (img: HTMLImageElement) => void;
    resetBrand: () => void;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

export const BrandProvider = ({ children }: { children: React.ReactNode }) => {
    const [brand, setBrand] = useState<BrandState>(INITIAL_STATE);

    const setLogo = (logoUrl: string) => {
        setBrand((prev) => ({ ...prev, logo: logoUrl }));
    };

    const updateColor = (key: keyof BrandPalette, hex: string) => {
        setBrand((prev) => ({
            ...prev,
            palette: {
                ...prev.palette,
                [key]: {
                    ...prev.palette[key],
                    hex,
                    rgb: hexToRgb(hex),
                },
            },
        }));
    };

    const updateFont = (fontPair: FontPair) => {
        setBrand((prev) => ({ ...prev, fonts: fontPair }));
    };

    const extractColorsFromLogo = (img: HTMLImageElement) => {
        try {
            const colorThief = new ColorThief();
            const palette = colorThief.getPalette(img, 5);

            if (palette && palette.length >= 3) {
                // Simple mapping strategy - can be improved
                // Assuming palette returns [r,g,b][]

                const toHex = (rgb: number[]) => {
                    return '#' + ((1 << 24) + (rgb[0] << 16) + (rgb[1] << 8) + rgb[2]).toString(16).slice(1).toUpperCase();
                };

                const newPalette: BrandPalette = {
                    ...brand.palette,
                    primary: { name: 'Primary', rgb: palette[0] as [number, number, number], hex: toHex(palette[0]) },
                    secondary: { name: 'Secondary', rgb: palette[1] as [number, number, number], hex: toHex(palette[1]) },
                    accent: { name: 'Accent', rgb: palette[2] as [number, number, number], hex: toHex(palette[2]) },
                    // Keep background/surface neutral for now or extract light colors if available
                };

                setBrand(prev => ({ ...prev, palette: newPalette }));
            }
        } catch (error) {
            console.error("Error extracting colors", error);
        }
    };

    const resetBrand = () => {
        setBrand(INITIAL_STATE);
    };

    return (
        <BrandContext.Provider value={{ brand, setLogo, updateColor, updateFont, extractColorsFromLogo, resetBrand }}>
            {children}
        </BrandContext.Provider>
    );
};

export const useBrand = () => {
    const context = useContext(BrandContext);
    if (context === undefined) {
        throw new Error('useBrand must be used within a BrandProvider');
    }
    return context;
};
