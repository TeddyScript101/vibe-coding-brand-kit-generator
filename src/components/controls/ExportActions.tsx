'use client';

import React, { useState } from 'react';
import { useBrand } from '@/hooks/useBrand';
import { Copy, Check, FileJson, FileCode } from 'lucide-react';
import clsx from 'clsx';

export const ExportActions = () => {
    const { brand } = useBrand();
    const [format, setFormat] = useState<'json' | 'css'>('css');
    const [copied, setCopied] = useState(false);

    const getJSON = () => {
        const exportData = {
            palette: {
                primary: brand.palette.primary.hex,
                secondary: brand.palette.secondary.hex,
                accent: brand.palette.accent.hex,
                background: brand.palette.background.hex,
                surface: brand.palette.surface.hex,
                text: brand.palette.text.hex,
            },
            fonts: {
                heading: brand.fonts.heading,
                body: brand.fonts.body,
            },
        };
        return JSON.stringify(exportData, null, 2);
    };

    const getCSS = () => {
        return `:root {
  /* Color Palette */
  --color-primary: ${brand.palette.primary.hex};
  --color-secondary: ${brand.palette.secondary.hex};
  --color-accent: ${brand.palette.accent.hex};
  --color-background: ${brand.palette.background.hex};
  --color-surface: ${brand.palette.surface.hex};
  --color-text: ${brand.palette.text.hex};

  /* Typography */
  --font-heading: '${brand.fonts.heading}', sans-serif;
  --font-body: '${brand.fonts.body}', sans-serif;
}`;
    };

    const content = format === 'json' ? getJSON() : getCSS();

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Export</h3>
                <div className="flex bg-gray-100 rounded-lg p-1">
                    <button
                        onClick={() => setFormat('css')}
                        className={clsx(
                            "px-3 py-1 text-xs font-medium rounded-md transition-all",
                            format === 'css' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                        )}
                    >
                        CSS
                    </button>
                    <button
                        onClick={() => setFormat('json')}
                        className={clsx(
                            "px-3 py-1 text-xs font-medium rounded-md transition-all",
                            format === 'json' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                        )}
                    >
                        JSON
                    </button>
                </div>
            </div>

            <div className="relative group">
                <textarea
                    readOnly
                    value={content}
                    className="w-full h-32 p-3 text-xs font-mono bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-gray-600"
                />
                <button
                    onClick={handleCopy}
                    className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg shadow-sm hover:bg-white transition-all text-gray-500 hover:text-blue-600"
                    title="Copy to clipboard"
                >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
            </div>
        </div>
    );
};
