'use client';

import React from 'react';
import { LogoUploader } from './LogoUploader';
import { ColorPalette } from './ColorPalette';
import { TypographySelector } from './TypographySelector';

export const ControlsPanel = () => {
    return (
        <div className="h-full bg-white border-r border-gray-200 flex flex-col">
            <div className="p-6 border-b border-gray-100">
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600">
                    Brand Kit AI
                </h1>
                <p className="text-sm text-gray-500 mt-1">Design your brand identity in seconds.</p>
            </div>

            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-200">
                <LogoUploader />
                <hr className="my-6 border-gray-100" />
                <ColorPalette />
                <hr className="my-6 border-gray-100" />
                <TypographySelector />
            </div>

            <div className="p-4 border-t border-gray-100 bg-gray-50">
                <p className="text-xs text-center text-gray-400">
                    Export feature coming soon
                </p>
            </div>
        </div>
    );
};
